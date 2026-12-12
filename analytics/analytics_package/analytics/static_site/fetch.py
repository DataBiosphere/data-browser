"""Fetch analytics data from GA4 for the static site."""

import math
import re
from contextlib import contextmanager
from datetime import date
from functools import partial
from urllib.parse import parse_qs, urlparse, urlsplit, urlunsplit

from .. import report_elements as elements
from .._report_utils import get_data_df_from_fields
from ..api import parse_filter_expressions
from ..entities import (
    ADDITIONAL_DATA_BEHAVIOR,
    DIMENSION_CUSTOM_URL,
    DIMENSION_ENTITY_NAME,
    DIMENSION_EVENT_NAME,
    DIMENSION_PAGE_PATH,
    DIMENSION_PAGE_PATH_PLUS_QUERY,
    DIMENSION_YEAR_MONTH,
    METRIC_EVENT_COUNT,
    METRIC_PAGE_VIEWS,
    METRIC_SESSIONS,
    METRIC_TOTAL_USERS,
    SYNTHETIC_DIMENSION_CLICKED_LINK,
    SYNTHETIC_METRIC_CLICKS,
)

METRIC_ENGAGEMENT_RATE = {
    "id": "engagementRate",
    "alias": "Engagement Rate",
}

# Regex matching page paths that are clearly not real pages (bot probes,
# broken markdown links, asset requests, etc.).
SUSPICIOUS_PAGE_PATH_RE = re.compile(
    r"("
    r"^/?\].*"  # broken markdown links e.g. /](https://...)
    r"|.*https?://.*"  # concatenated URLs e.g. /overview/securityhttps://...
    r"|^/[^/]*@[^/]*"  # email-as-path e.g. /help@lists...
    r"|^//.*"  # double-slash probes e.g. //checkout/
    r"|^/[^/]*\.[^/]+$"  # file extensions at root e.g. /robots.txt, /favicon-32x32.png
    r"|^/feed$"  # RSS probes
    r"|^/\).*"  # broken parens e.g. /), /).
    r"|^/[^/]*\).*"  # broken parens e.g. /events)
    r"|^/docs(-\w+)?/"  # CMS probes e.g. /docs/, /docs-EN/
    r")"
)

_LINK_KEY = "link_key"

_ENTITY_PATH_RE = re.compile(r"^(/[^/]+/[0-9a-f-]+).*", re.IGNORECASE)


def event_key(event):
    """Return the unique key for a custom event config dict."""
    return event.get("key", event["event_name"])


def _count_events(event_name, params, page_path_regex=None, click_url_regex=None):
    """Fetch event count, optionally filtered by page path and/or click URL regex."""
    dimensions = [DIMENSION_EVENT_NAME]
    if page_path_regex:
        dimensions.append(DIMENSION_PAGE_PATH)
    if click_url_regex:
        dimensions.append(DIMENSION_CUSTOM_URL)

    df = get_data_df_from_fields(
        [METRIC_EVENT_COUNT],
        dimensions,
        dimension_filter=f"eventName=={event_name}",
        **params,
    )

    if len(df) == 0:
        return 0

    df = _filter_event_rows(df, page_path_regex, click_url_regex)

    return int(df[METRIC_EVENT_COUNT["alias"]].sum())


def _filter_event_rows(df, page_path_regex, click_url_regex):
    """Keep rows whose page path matches and whose click URL contains the regexes.

    A regex that is None or empty skips its filter.
    """
    if page_path_regex:
        df = df[df[DIMENSION_PAGE_PATH["alias"]].str.match(page_path_regex, na=False)]
    if click_url_regex:
        df = df[
            df[DIMENSION_CUSTOM_URL["alias"]].str.contains(click_url_regex, na=False)
        ]
    return df


def get_custom_event_change(
    event_name, params_current, params_prior, page_path_regex=None, click_url_regex=None
):
    """Fetch a custom event count with month-over-month change.

    Args:
        event_name: GA4 event name (e.g., "chat_submitted").
        params_current: Analytics params for the current period.
        params_prior: Analytics params for the prior period.
        page_path_regex: Optional regex to filter by page path.
        click_url_regex: Optional regex to filter by click URL.

    Returns:
        Dict with "current", "prior", and "change" keys.
    """
    current_count = _count_events(
        event_name, params_current, page_path_regex, click_url_regex
    )
    prior_count = _count_events(
        event_name, params_prior, page_path_regex, click_url_regex
    )

    change = None
    if prior_count > 0:
        change = (current_count - prior_count) / prior_count

    return {"current": current_count, "prior": prior_count, "change": change}


def get_event_detail_table(
    event_name, params, page_path_regex=None, click_url_regex=None
):
    """Fetch event details broken down by page path and entity name.

    Args:
        event_name: GA4 event name.
        params: Analytics params for the period.
        page_path_regex: Optional regex to filter by page path.
        click_url_regex: Optional regex to filter by click URL.

    Returns:
        List of dicts with "page_path", "entity_name", and "count" keys,
        sorted by count descending. Includes "click_url" when click_url_regex is used.
    """
    dimensions = [DIMENSION_EVENT_NAME, DIMENSION_PAGE_PATH, DIMENSION_ENTITY_NAME]
    if click_url_regex:
        dimensions.append(DIMENSION_CUSTOM_URL)

    df = get_data_df_from_fields(
        [METRIC_EVENT_COUNT],
        dimensions,
        dimension_filter=f"eventName=={event_name}",
        **params,
    )

    if len(df) == 0:
        return []

    df = _filter_event_rows(df, page_path_regex, click_url_regex)

    if len(df) == 0:
        return []

    export_cols = [DIMENSION_PAGE_PATH["alias"], DIMENSION_ENTITY_NAME["alias"]]
    output_names = ["page_path", "entity_name"]
    if click_url_regex:
        export_cols.append(DIMENSION_CUSTOM_URL["alias"])
        output_names.append("click_url")
    export_cols.append(METRIC_EVENT_COUNT["alias"])
    output_names.append("count")

    result = df[export_cols].copy()
    result.columns = output_names
    result["count"] = result["count"].astype(int)
    result = result.sort_values("count", ascending=False)
    return result.to_dict(orient="records")


def get_file_downloads(params):
    """Fetch file_downloaded event count.

    Returns:
        Total count of file_downloaded events (int).
    """
    df = elements.get_index_table_download_df(params)

    if len(df) == 0:
        return 0

    return int(df[METRIC_EVENT_COUNT["alias"]].sum())


def get_access_requests(params, url_patterns, *, case_insensitive_hosts):
    """Fetch outbound_link_clicked events filtered by URL patterns.

    Args:
        params: Analytics params for the period.
        url_patterns: List of URL substrings to match (e.g., ["duos.org", "dbgap.ncbi.nlm.nih.gov"]).
        case_insensitive_hosts: Hosts whose link paths ignore case, as in
            get_outbound_link_totals_change.

    Returns:
        List of dicts with "page_path", "click_url", and "count" keys,
        sorted by count descending. Links are grouped per page as in
        get_outbound_link_totals_change.
    """
    df = get_data_df_from_fields(
        [METRIC_EVENT_COUNT],
        [DIMENSION_EVENT_NAME, DIMENSION_PAGE_PATH, DIMENSION_CUSTOM_URL],
        dimension_filter="eventName==outbound_link_clicked",
        **params,
    )

    if len(df) == 0:
        return []

    url_col = DIMENSION_CUSTOM_URL["alias"]
    mask = df[url_col].str.contains(
        "|".join(re.escape(p) for p in url_patterns), case=False, na=False
    )
    df = df[mask]

    if len(df) == 0:
        return []

    result = df[
        [DIMENSION_PAGE_PATH["alias"], url_col, METRIC_EVENT_COUNT["alias"]]
    ].copy()
    result.columns = ["page_path", "click_url", "count"]
    result["count"] = result["count"].astype(int)
    # Normalize page paths to entity base path (e.g., /projects/UUID/sub-page -> /projects/UUID).
    result["page_path"] = result["page_path"].str.replace(
        _ENTITY_PATH_RE, r"\1", regex=True
    )
    result = result.groupby(["page_path", "click_url"], as_index=False)["count"].sum()
    result[_LINK_KEY] = result["click_url"].map(
        lambda url: _link_group_key(url, case_insensitive_hosts)
    )
    # groupby left result sorted by click_url, so this stable sort keeps ties in that order.
    result = (
        result.sort_values("count", ascending=False, kind="stable")
        .groupby(["page_path", _LINK_KEY], as_index=False)
        .agg(click_url=("click_url", "first"), count=("count", "sum"))
        .drop(columns=_LINK_KEY)
    )
    result = result.sort_values("count", ascending=False)
    return result.to_dict(orient="records")


def get_file_download_events(params):
    """Fetch GA4 enhanced measurement file_download event count.

    Returns:
        Total count of file_download events (int).
    """
    df = get_data_df_from_fields(
        [METRIC_EVENT_COUNT],
        [DIMENSION_EVENT_NAME],
        dimension_filter="eventName==file_download",
        **params,
    )

    if len(df) == 0:
        return 0

    return int(df[METRIC_EVENT_COUNT["alias"]].sum())


def _link_group_key(link, case_insensitive_hosts):
    """Return link with its scheme and host lowercased, and its path too for listed hosts."""
    parts = urlsplit(link)
    path = (
        parts.path.lower() if parts.hostname in case_insensitive_hosts else parts.path
    )
    userinfo, at, host = parts.netloc.rpartition("@")
    return urlunsplit(
        (
            parts.scheme.lower(),
            userinfo + at + host.lower(),
            path,
            parts.query,
            parts.fragment,
        )
    )


def _outbound_link_totals_df(
    analytics_params, case_insensitive_hosts, ignore_index=False
):
    """Fetch outbound link clicks summed per _link_group_key key across source pages.

    The link column holds the key's most-clicked spelling, ties going to the
    first in sort order.
    """
    link = SYNTHETIC_DIMENSION_CLICKED_LINK["alias"]
    clicks = SYNTHETIC_METRIC_CLICKS["alias"]
    per_link = (
        elements.get_outbound_links_df(analytics_params)
        .groupby(link, as_index=False)[clicks]
        .sum()
    )
    per_link[_LINK_KEY] = per_link[link].map(
        lambda url: _link_group_key(url, case_insensitive_hosts)
    )
    # groupby left per_link sorted by link, so this stable sort keeps ties in that order.
    df = (
        per_link.sort_values(clicks, ascending=False, kind="stable")
        .groupby(_LINK_KEY)
        .agg(**{clicks: (clicks, "sum"), link: (link, "first")})
    )
    return df.reset_index() if ignore_index else df


def get_outbound_link_totals_change(
    params,
    start_current,
    end_current,
    start_prior,
    end_prior,
    *,
    case_insensitive_hosts,
):
    """Fetch clicks per link clicked this month, with the change from the prior month.

    Links are grouped as _link_group_key gives, and each row shows the link's
    most-clicked spelling this month.
    """
    df = elements.get_one_period_change_df(
        partial(
            _outbound_link_totals_df, case_insensitive_hosts=case_insensitive_hosts
        ),
        [SYNTHETIC_METRIC_CLICKS],
        params,
        start_current,
        end_current,
        start_prior,
        end_prior,
        sort_results=[SYNTHETIC_METRIC_CLICKS],
    )
    return df.loc[df[SYNTHETIC_METRIC_CLICKS["alias"]] > 0].drop(columns=_LINK_KEY)


def get_filter_selected_change(
    params, start_current, end_current, start_prior, end_prior
):
    """Fetch filter selections made this month, with the change from the prior month."""
    df = elements.get_index_filter_selected_change(
        params, start_current, end_current, start_prior, end_prior
    )
    return df.loc[df[METRIC_EVENT_COUNT["alias"]] > 0]


def _normalize_page_path(path):
    """Return path without trailing slashes; a path of only slashes stays as it is."""
    return path.rstrip("/") or path


def _page_views_df(analytics_params, ignore_index=False):
    """Fetch page views and users summed per _normalize_page_path path."""
    page = DIMENSION_PAGE_PATH["alias"]
    df = elements.get_page_views_df(analytics_params, ignore_index=True)
    df[page] = df[page].map(_normalize_page_path)
    return df.groupby(page, as_index=not ignore_index).sum()


def get_page_views_totals_change(
    params, start_current, end_current, start_prior, end_prior
):
    """Fetch views per page viewed this month, with the change from the prior month.

    Paths are grouped as _normalize_page_path gives.
    """
    metrics = [METRIC_PAGE_VIEWS, METRIC_TOTAL_USERS]
    df = elements.get_one_period_change_df(
        _page_views_df,
        metrics,
        params,
        start_current,
        end_current,
        start_prior,
        end_prior,
        sort_results=metrics,
    )
    return df.loc[df[METRIC_PAGE_VIEWS["alias"]] > 0]


def _mean_engagement_rate(df):
    """Return df's mean engagement rate, or None when it is NaN, as for a df with no rows."""
    mean = float(df[METRIC_ENGAGEMENT_RATE["alias"]].mean())
    return None if math.isnan(mean) else mean


def get_search_queries(params, search_path="/search"):
    """Fetch search queries by extracting query params from pagePathPlusQueryString.

    Args:
        params: Analytics params for the period.
        search_path: The search page path prefix (default: "/search").

    Returns:
        Dict with "total" (int) and "queries" (list of dicts with "query" and "count").
    """
    df = get_data_df_from_fields(
        [METRIC_PAGE_VIEWS],
        [DIMENSION_PAGE_PATH_PLUS_QUERY],
        dimension_filter=f"pagePathPlusQueryString=@{search_path}?",
        **params,
    )

    if len(df) == 0:
        return {"total": 0, "queries": []}

    path_col = DIMENSION_PAGE_PATH_PLUS_QUERY["alias"]
    views_col = METRIC_PAGE_VIEWS["alias"]

    aggregated = {}
    for _, row in df.iterrows():
        parsed = parse_qs(urlparse(row[path_col]).query)
        query = parsed.get("q", parsed.get("query", [""]))[0]
        if query:
            aggregated[query] = aggregated.get(query, 0) + int(row[views_col])

    queries = [{"query": q, "count": c} for q, c in aggregated.items()]
    queries.sort(key=lambda x: x["count"], reverse=True)
    total = sum(q["count"] for q in queries)

    return {"total": total, "queries": queries}


def _generate_month_range(start_date, end_date):
    """Generate a list of YYYY-MM strings covering the given date range."""
    from datetime import datetime

    start = datetime.strptime(start_date[:7], "%Y-%m")
    end = datetime.strptime(end_date[:7], "%Y-%m")
    months = []
    current = start
    while current <= end:
        months.append(current.strftime("%Y-%m"))
        if current.month == 12:
            current = current.replace(year=current.year + 1, month=1)
        else:
            current = current.replace(month=current.month + 1)
    return months


def _monthly_counts_from_df(
    df, start_date, end_date, page_path_regex=None, click_url_regex=None
):
    """Aggregate a DataFrame of event counts into monthly totals.

    Args:
        df: DataFrame with DIMENSION_YEAR_MONTH and METRIC_EVENT_COUNT columns,
            plus DIMENSION_PAGE_PATH when page_path_regex is set and
            DIMENSION_CUSTOM_URL when click_url_regex is set.
        start_date: Start date string (YYYY-MM-DD) for filling missing months.
        end_date: End date string (YYYY-MM-DD) for filling missing months.
        page_path_regex: Optional regex to filter by page path before aggregating.
        click_url_regex: Optional regex searched for in the click URL before
            aggregating.

    Returns:
        List of dicts with "month" (YYYY-MM) and "count" keys, sorted by month.
    """
    all_months = _generate_month_range(start_date, end_date)

    if len(df) == 0:
        return [{"month": m, "count": 0} for m in all_months]

    df = _filter_event_rows(df, page_path_regex, click_url_regex)

    month_col = DIMENSION_YEAR_MONTH["alias"]
    count_col = METRIC_EVENT_COUNT["alias"]
    grouped = df.groupby(month_col, as_index=False)[count_col].sum()
    grouped[month_col] = grouped[month_col].apply(
        lambda m: f"{m[:4]}-{m[4:]}" if len(m) == 6 and "-" not in m else m
    )
    counts_by_month = grouped.set_index(month_col)[count_col].astype(int).to_dict()
    return [{"month": m, "count": counts_by_month.get(m, 0)} for m in all_months]


def _fetch_event_monthly_df(
    event_name, params, needs_page_path=False, needs_click_url=False
):
    """Fetch raw monthly event data from GA4.

    Args:
        event_name: GA4 event name.
        params: Analytics params including start_date and end_date.
        needs_page_path: Whether to include DIMENSION_PAGE_PATH for regex filtering.
        needs_click_url: Whether to include DIMENSION_CUSTOM_URL for regex filtering.

    Returns:
        DataFrame with event name, year-month and event count columns, plus the
        page path and click URL columns when requested.
    """
    dimensions = [DIMENSION_EVENT_NAME, DIMENSION_YEAR_MONTH]
    if needs_page_path:
        dimensions.append(DIMENSION_PAGE_PATH)
    if needs_click_url:
        dimensions.append(DIMENSION_CUSTOM_URL)

    return get_data_df_from_fields(
        [METRIC_EVENT_COUNT],
        dimensions,
        dimension_filter=f"eventName=={event_name}",
        **params,
    )


@contextmanager
def _fetching(name):
    """Print that name is being fetched; re-raise any error with a note naming it."""
    print(f"Fetching {name}...")
    try:
        yield
    except Exception as e:
        e.add_note(f"While fetching {name}")
        raise


def fetch_data(
    ga_authentication,
    property_id,
    current_month,
    analytics_start,
    custom_events=None,
    event_charts=None,
    historic_data_path=None,
    access_request_urls=None,
    exclude_pages=None,
    base_dimension_filter=None,
    search_path=None,
    exclude_dates=None,
    filter_selections=True,
    file_downloads=True,
    file_download_events=True,
    case_insensitive_link_hosts=None,
):
    """Fetch all analytics data for the static site.

    Args:
        ga_authentication: GA4 authentication object from analytics.api.authenticate.
        property_id: GA4 property ID.
        current_month: Current month string (YYYY-MM).
        analytics_start: Start date for all-time data (YYYY-MM-DD).
        custom_events: List of dicts with "event_name" and "label" keys.
        historic_data_path: Path to historic UA data JSON file (optional).
        exclude_pages: Optional list of page paths to exclude from pageview data.
        base_dimension_filter: Optional GA4 dimension filter dict applied to all queries.
        search_path: Optional search page path to extract search queries from (e.g., "/search").
        exclude_dates: Optional list of dates (YYYY-MM-DD) to exclude from all queries,
            e.g. days with known synthetic/bot traffic. Applies to GA4 queries only,
            not to data merged from historic_data_path.
        filter_selections: Whether to query filter_selected events. When False,
            "filter_selected" is None.
        file_downloads: Whether to query file_downloaded events. When False,
            "file_downloads" is None.
        file_download_events: Whether to query GA4 file_download events. When
            False, "file_download_events" is None.
        case_insensitive_link_hosts: Optional list of hosts, such as
            ["duos.org"], whose outbound link paths are grouped without regard
            to case. See generate_site.

    Returns:
        Dict containing DataFrames and stats for each data type.

    Raises:
        ValueError: If case_insensitive_link_hosts is a str, or has an entry
            containing "/" or ":".
        Exception: Any error from a query propagates, with a note naming the
            section being fetched.
    """
    if custom_events is None:
        custom_events = []

    if isinstance(case_insensitive_link_hosts, str):
        raise ValueError(
            "case_insensitive_link_hosts must be a list of hosts, "
            f"got the str {case_insensitive_link_hosts!r}"
        )
    hosts = case_insensitive_link_hosts or ()
    for host in hosts:
        if "/" in host or ":" in host:
            raise ValueError(
                f"case_insensitive_link_hosts entries must be bare hosts, got: {host!r}"
            )
    case_insensitive_hosts = frozenset(host.lower() for host in hosts)

    if exclude_dates:
        for d in exclude_dates:
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", d):
                raise ValueError(
                    f"exclude_dates entries must be YYYY-MM-DD, got: {d!r}"
                )
            date.fromisoformat(d)
        base_dimension_filter = parse_filter_expressions(
            [
                base_dimension_filter,
                ";".join(f"date!={d.replace('-', '')}" for d in exclude_dates),
            ],
            False,
        )
        print(f"Excluding dates from all queries: {', '.join(exclude_dates)}")

    report_dates = elements.get_bounds_for_month_and_prev(current_month)
    start_date_current = report_dates["start_current"]
    end_date_current = report_dates["end_current"]
    start_date_prior = report_dates["start_previous"]
    end_date_prior = report_dates["end_previous"]

    print(f"Current month: {start_date_current} to {end_date_current}")
    print(f"Prior month: {start_date_prior} to {end_date_prior}")

    params = {
        "service_system": ga_authentication,
        "start_date": start_date_current,
        "end_date": end_date_current,
        "property": property_id,
    }
    if base_dimension_filter:
        params["base_dimension_filter"] = base_dimension_filter
    params_all_time = {
        **params,
        "start_date": analytics_start,
        "end_date": end_date_current,
    }
    params_prior = {
        **params,
        "start_date": start_date_prior,
        "end_date": end_date_prior,
    }

    historic_kwargs = (
        {
            "additional_data_path": historic_data_path,
            "additional_data_behavior": ADDITIONAL_DATA_BEHAVIOR.ADD,
        }
        if historic_data_path
        else {}
    )
    with _fetching("monthly traffic"):
        df_monthly_traffic = elements.get_page_views_over_time_df(
            params_all_time, **historic_kwargs
        )

    with _fetching("pageviews"):
        df_pageviews = get_page_views_totals_change(
            params,
            start_date_current,
            end_date_current,
            start_date_prior,
            end_date_prior,
        )

    if exclude_pages and df_pageviews is not None and len(df_pageviews) > 0:
        page_col = DIMENSION_PAGE_PATH["alias"]
        excluded = {_normalize_page_path(page) for page in exclude_pages}
        df_pageviews = df_pageviews[~df_pageviews[page_col].isin(excluded)]
        print(f"  Excluded {len(exclude_pages)} page(s) from pageviews")

    if df_pageviews is not None and len(df_pageviews) > 0:
        page_col = DIMENSION_PAGE_PATH["alias"]
        suspicious_mask = df_pageviews[page_col].str.match(
            SUSPICIOUS_PAGE_PATH_RE, na=False
        )
        n_suspicious = suspicious_mask.sum()
        if n_suspicious > 0:
            df_pageviews = df_pageviews[~suspicious_mask]
            print(f"  Filtered {n_suspicious} suspicious page path(s)")

    with _fetching("outbound links"):
        df_outbound = get_outbound_link_totals_change(
            params,
            start_date_current,
            end_date_current,
            start_date_prior,
            end_date_prior,
            case_insensitive_hosts=case_insensitive_hosts,
        )

    df_filter_selected = None
    if filter_selections:
        with _fetching("filter selections"):
            df_filter_selected = get_filter_selected_change(
                params,
                start_date_current,
                end_date_current,
                start_date_prior,
                end_date_prior,
            )

    with _fetching("sessions and engagement"):
        df_sessions_current = get_data_df_from_fields(
            [METRIC_SESSIONS, METRIC_ENGAGEMENT_RATE],
            [],
            **params,
        )
        df_sessions_prior = get_data_df_from_fields(
            [METRIC_SESSIONS, METRIC_ENGAGEMENT_RATE],
            [],
            **params_prior,
        )
    sessions_current = (
        int(df_sessions_current[METRIC_SESSIONS["alias"]].sum())
        if len(df_sessions_current) > 0
        else 0
    )
    sessions_prior = (
        int(df_sessions_prior[METRIC_SESSIONS["alias"]].sum())
        if len(df_sessions_prior) > 0
        else 0
    )
    engagement_current = _mean_engagement_rate(df_sessions_current)
    engagement_prior = _mean_engagement_rate(df_sessions_prior)

    file_downloads_total = None
    if file_downloads:
        with _fetching("file downloads"):
            file_downloads_total = get_file_downloads(params)

    access_requests = []
    if access_request_urls:
        with _fetching("access requests"):
            access_requests = get_access_requests(
                params,
                access_request_urls,
                case_insensitive_hosts=case_insensitive_hosts,
            )

    file_download_events_total = None
    if file_download_events:
        with _fetching("file download events"):
            file_download_events_total = get_file_download_events(params)

    search_queries = {"total": 0, "queries": []}
    if search_path:
        with _fetching("search queries"):
            search_queries = get_search_queries(params, search_path)

    data = {
        "sessions": {
            "current": sessions_current,
            "prior": sessions_prior,
        },
        "engagement_rate": {
            "current": engagement_current,
            "prior": engagement_prior,
        },
        "monthly_traffic": df_monthly_traffic,
        "pageviews": df_pageviews,
        "outbound": df_outbound,
        "filter_selected": df_filter_selected,
        "file_downloads": file_downloads_total,
        "access_requests": access_requests,
        "search_queries": search_queries,
        "file_download_events": file_download_events_total,
        "dates": {
            "start_current": start_date_current,
            "end_current": end_date_current,
            "start_prior": start_date_prior,
            "end_prior": end_date_prior,
        },
    }

    for event in custom_events:
        key = event_key(event)
        with _fetching(f"custom event {event['label']}"):
            data[f"event_{key}"] = get_custom_event_change(
                event["event_name"],
                params,
                params_prior,
                page_path_regex=event.get("page_path_regex"),
                click_url_regex=event.get("click_url_regex"),
            )
        if event.get("detail_table"):
            with _fetching(f"custom event {event['label']} detail table"):
                data[f"event_{key}_detail"] = get_event_detail_table(
                    event["event_name"],
                    params,
                    page_path_regex=event.get("page_path_regex"),
                    click_url_regex=event.get("click_url_regex"),
                )

    if event_charts:
        chart_start = event_charts.get("chart_start", analytics_start)
        params_chart = {
            **params,
            "start_date": chart_start,
            "end_date": end_date_current,
        }
        data["event_chart_config"] = event_charts

        # Group series by event_name to avoid duplicate API calls
        series_by_event = {}
        for chart in event_charts.get("charts", []):
            for series in chart.get("series", []):
                event_name = series.get("event_name", series["event_key"])
                series_by_event.setdefault(event_name, []).append(series)

        for event_name, series_list in series_by_event.items():
            needs_page_path = any(s.get("page_path_regex") for s in series_list)
            needs_click_url = any(s.get("click_url_regex") for s in series_list)
            with _fetching(f"monthly counts for {event_name}"):
                df = _fetch_event_monthly_df(
                    event_name,
                    params_chart,
                    needs_page_path=needs_page_path,
                    needs_click_url=needs_click_url,
                )
            for series in series_list:
                data[f"event_chart_{series['event_key']}"] = _monthly_counts_from_df(
                    df,
                    chart_start,
                    end_date_current,
                    page_path_regex=series.get("page_path_regex"),
                    click_url_regex=series.get("click_url_regex"),
                )

    print("Data fetching complete!")
    return data
