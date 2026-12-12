import unittest
from contextlib import ExitStack, redirect_stdout
from io import StringIO
from unittest import mock

import pandas as pd
from analytics.static_site import fetch

ARGS = {
    "ga_authentication": None,
    "property_id": "1",
    "current_month": "2026-10",
    "analytics_start": "2024-01-01",
}
OPTIONAL_SECTIONS = {
    "access_request_urls": ["duos.org"],
    "custom_events": [
        {"event_name": "chat_submitted", "label": "Chats", "detail_table": True}
    ],
    "event_charts": {"charts": [{"series": [{"event_key": "chat_submitted"}]}]},
    "search_path": "/search",
}
SESSIONS_DF = pd.DataFrame({"Sessions": [3], "Engagement Rate": [0.5]})

MONTH = fetch.DIMENSION_YEAR_MONTH["alias"]
PAGE = fetch.DIMENSION_PAGE_PATH["alias"]
URL = fetch.DIMENSION_CUSTOM_URL["alias"]
COUNT = fetch.METRIC_EVENT_COUNT["alias"]
PAGE_REGEX = r"^/atlases/"
CLICK_REGEX = r"integrated-object"

# (patch target on fetch, note name) for every query fetch_data wraps.
QUERIES = [
    ("elements.get_page_views_over_time_df", "monthly traffic"),
    ("get_page_views_totals_change", "pageviews"),
    ("get_outbound_link_totals_change", "outbound links"),
    ("get_filter_selected_change", "filter selections"),
    ("get_data_df_from_fields", "sessions and engagement"),
    ("get_file_downloads", "file downloads"),
    ("get_access_requests", "access requests"),
    ("get_file_download_events", "file download events"),
    ("get_search_queries", "search queries"),
    ("get_custom_event_change", "custom event Chats"),
    ("get_event_detail_table", "custom event Chats detail table"),
    ("_fetch_event_monthly_df", "monthly counts for chat_submitted"),
]


def _event_rows(rows):
    """Build an event-count DataFrame from (month, page, url, count) tuples."""
    return pd.DataFrame(rows, columns=[MONTH, PAGE, URL, COUNT])


def _fetch(stubs, **kwargs):
    with ExitStack() as stack:
        for target, stub in stubs.items():
            owner, _, attr = target.rpartition(".")
            stack.enter_context(
                mock.patch.object(fetch.elements if owner else fetch, attr, stub)
            )
        stack.enter_context(redirect_stdout(StringIO()))
        return fetch.fetch_data(**ARGS, **kwargs)


def _stubs():
    return {
        "elements.get_page_views_over_time_df": mock.Mock(return_value="TRAFFIC"),
        "get_page_views_totals_change": mock.Mock(return_value=None),
        "get_outbound_link_totals_change": mock.Mock(return_value="OUTBOUND"),
        "get_filter_selected_change": mock.Mock(return_value="FILTERS"),
        "get_data_df_from_fields": mock.Mock(return_value=SESSIONS_DF),
        "get_file_downloads": mock.Mock(return_value=5),
        "get_access_requests": mock.Mock(return_value=[]),
        "get_file_download_events": mock.Mock(return_value=7),
        "get_search_queries": mock.Mock(return_value={"total": 0, "queries": []}),
        "get_custom_event_change": mock.Mock(return_value={}),
        "get_event_detail_table": mock.Mock(return_value=[]),
        "_fetch_event_monthly_df": mock.Mock(return_value=pd.DataFrame()),
        "_monthly_counts_from_df": mock.Mock(return_value=[]),
    }


class TestFetchData(unittest.TestCase):
    def test_query_error_propagates_with_note_naming_section(self):
        for target, name in QUERIES:
            with self.subTest(name):
                stubs = _stubs()
                stubs[target] = mock.Mock(side_effect=RuntimeError("GA4 400"))
                with self.assertRaises(RuntimeError) as raised:
                    _fetch(stubs, **OPTIONAL_SECTIONS)
                self.assertEqual(raised.exception.__notes__, [f"While fetching {name}"])

    def test_flag_off_skips_query_and_sets_none(self):
        cases = [
            ("filter_selections", "get_filter_selected_change", "filter_selected"),
            ("file_downloads", "get_file_downloads", "file_downloads"),
            (
                "file_download_events",
                "get_file_download_events",
                "file_download_events",
            ),
        ]
        for flag, target, key in cases:
            with self.subTest(flag):
                stubs = _stubs()
                data = _fetch(stubs, **{flag: False})
                stubs[target].assert_not_called()
                self.assertIsNone(data[key])

    def test_defaults_run_all_three_section_queries(self):
        stubs = _stubs()
        data = _fetch(stubs)
        self.assertEqual(data["filter_selected"], "FILTERS")
        self.assertEqual(data["file_downloads"], 5)
        self.assertEqual(data["file_download_events"], 7)

    def test_engagement_rate_is_none_for_an_empty_or_nan_month(self):
        empty = pd.DataFrame(columns=["Sessions", "Engagement Rate"])
        nan = pd.DataFrame({"Sessions": [3], "Engagement Rate": [float("nan")]})
        cases = [
            (empty, SESSIONS_DF, {"current": None, "prior": 0.5}),
            (nan, SESSIONS_DF, {"current": None, "prior": 0.5}),
            (SESSIONS_DF, SESSIONS_DF, {"current": 0.5, "prior": 0.5}),
        ]
        for current, prior, expected in cases:
            frames = {"2026-10-01": current, "2026-09-01": prior}
            stubs = _stubs()
            stubs["get_data_df_from_fields"] = mock.Mock(
                side_effect=lambda *_, frames=frames, **params: frames[
                    params["start_date"]
                ]
            )
            with self.subTest(expected=expected):
                self.assertEqual(_fetch(stubs)["engagement_rate"], expected)

    def test_exclude_pages_matches_paths_without_trailing_slashes(self):
        stubs = _stubs()
        stubs["get_page_views_totals_change"] = mock.Mock(
            return_value=pd.DataFrame({PAGE: ["/foo", "/bar"], VIEWS: [5, 3]})
        )
        data = _fetch(stubs, exclude_pages=["/foo/"])
        self.assertEqual(list(data["pageviews"][PAGE]), ["/bar"])

    def test_keeps_merged_paths_that_only_look_suspicious_without_the_slash(self):
        stubs = _stubs()
        stubs["get_page_views_totals_change"] = mock.Mock(
            return_value=pd.DataFrame({PAGE: ["/v2.0", "/feed"], VIEWS: [5, 3]})
        )
        self.assertEqual(list(_fetch(stubs)["pageviews"][PAGE]), ["/v2.0", "/feed"])


class TestMonthlyCountsClickUrl(unittest.TestCase):
    def test_counts_only_rows_whose_click_url_matches(self):
        df = _event_rows(
            [
                ("202610", "/atlases/a", "https://x.org/integrated-object/1", 2),
                ("202610", "/atlases/a", "https://x.org/other/1", 30),
                ("202611", "/atlases/b", "https://x.org/integrated-object/2", 5),
                ("202611", "/atlases/b", "(not set)", 40),
            ]
        )
        counts = fetch._monthly_counts_from_df(
            df, "2026-10-01", "2026-11-30", click_url_regex=CLICK_REGEX
        )
        self.assertEqual(
            counts,
            [{"month": "2026-10", "count": 2}, {"month": "2026-11", "count": 5}],
        )

    def test_chart_count_equals_card_count_for_the_same_filters(self):
        df = _event_rows(
            [
                ("202611", "/atlases/a", "https://x.org/integrated-object/1", 3),
                ("202611", "/atlases/a", "https://x.org/other/1", 50),
                ("202611", "/projects/p", "https://x.org/integrated-object/2", 70),
                ("202611", "/atlases/b", "https://x.org/integrated-object/3", 4),
            ]
        )
        with mock.patch.object(fetch, "get_data_df_from_fields", return_value=df):
            card = fetch._count_events(
                "download",
                {},
                page_path_regex=PAGE_REGEX,
                click_url_regex=CLICK_REGEX,
            )
        chart = fetch._monthly_counts_from_df(
            df,
            "2026-11-01",
            "2026-11-30",
            page_path_regex=PAGE_REGEX,
            click_url_regex=CLICK_REGEX,
        )
        self.assertEqual(card, 7)
        self.assertEqual(chart, [{"month": "2026-11", "count": card}])


class TestFetchEventMonthlyDf(unittest.TestCase):
    def _dimensions(self, **kwargs):
        with mock.patch.object(fetch, "get_data_df_from_fields") as query:
            fetch._fetch_event_monthly_df("download", {}, **kwargs)
        return query.call_args.args[1]

    def test_requests_click_url_only_when_needed(self):
        self.assertIn(
            fetch.DIMENSION_CUSTOM_URL, self._dimensions(needs_click_url=True)
        )
        self.assertNotIn(fetch.DIMENSION_CUSTOM_URL, self._dimensions())


class TestFetchDataEventCharts(unittest.TestCase):
    def test_series_click_url_regex_reaches_query_and_counts(self):
        series = {
            "event_key": "downloads",
            "event_name": "download",
            "page_path_regex": PAGE_REGEX,
            "click_url_regex": CLICK_REGEX,
        }
        stubs = _stubs()
        _fetch(stubs, event_charts={"charts": [{"series": [series]}]})
        query = stubs["_fetch_event_monthly_df"]
        query.assert_called_once()
        self.assertIs(query.call_args.kwargs["needs_click_url"], True)
        counts = stubs["_monthly_counts_from_df"]
        self.assertEqual(counts.call_args.kwargs["click_url_regex"], CLICK_REGEX)


class TestEventDetailTable(unittest.TestCase):
    def test_keeps_only_rows_matching_both_regexes(self):
        df = _event_rows(
            [
                ("202611", "/atlases/a", "https://x.org/integrated-object/1", 3),
                ("202611", "/atlases/a", "https://x.org/other/1", 50),
                ("202611", "/projects/p", "https://x.org/integrated-object/2", 70),
            ]
        ).assign(**{fetch.DIMENSION_ENTITY_NAME["alias"]: "Atlas A"})
        with mock.patch.object(fetch, "get_data_df_from_fields", return_value=df):
            rows = fetch.get_event_detail_table(
                "download",
                {},
                page_path_regex=PAGE_REGEX,
                click_url_regex=CLICK_REGEX,
            )
        self.assertEqual(
            rows,
            [
                {
                    "page_path": "/atlases/a",
                    "entity_name": "Atlas A",
                    "click_url": "https://x.org/integrated-object/1",
                    "count": 3,
                }
            ],
        )


VIEWS = fetch.METRIC_PAGE_VIEWS["alias"]
VIEWS_CHANGE = fetch.METRIC_PAGE_VIEWS["change_alias"]
USERS = fetch.METRIC_TOTAL_USERS["alias"]
FILTER_NAME = fetch.elements.e.DIMENSION_FILTER_NAME["alias"]
FILTER_VALUE = fetch.elements.e.DIMENSION_FILTER_VALUE["alias"]
COUNT_CHANGE = fetch.METRIC_EVENT_COUNT["change_alias"]
AUGUST_AND_JULY = ("2026-08-01", "2026-08-31", "2026-07-01", "2026-07-31")


class TestPageViewsTotalsChange(unittest.TestCase):
    def test_merges_trailing_slash_paths_and_drops_pages_not_viewed_this_month(self):
        rows_by_start_date = {
            "2026-08-01": [("/x/", 5), ("/x", 3), ("/", 4), ("/docs/", 7)],
            "2026-07-01": [("/x/", 4), ("/gone", 6)],
        }

        def page_views_df(analytics_params, ignore_index):
            self.assertIs(ignore_index, True)
            rows = rows_by_start_date[analytics_params["start_date"]]
            return pd.DataFrame(
                [(page, views, views) for page, views in rows],
                columns=[PAGE, VIEWS, USERS],
            )

        with mock.patch.object(
            fetch.elements, "get_page_views_df", side_effect=page_views_df
        ):
            df = fetch.get_page_views_totals_change({}, *AUGUST_AND_JULY)
        self.assertEqual(
            list(zip(df[PAGE], df[VIEWS], strict=True)),
            [("/x", 8), ("/", 4)],
        )
        self.assertEqual(df.loc[df[PAGE] == "/x", VIEWS_CHANGE].item(), 1.0)


class TestFilterSelectedChange(unittest.TestCase):
    def test_drops_filters_not_selected_this_month(self):
        rows_by_start_date = {
            "2026-08-01": [("Consent", "GRU", 3)],
            "2026-07-01": [("Consent", "GRU", 2), ("Access", "Open", 5)],
        }

        def filter_selected_df(analytics_params, ignore_index):
            self.assertIs(ignore_index, False)
            rows = rows_by_start_date[analytics_params["start_date"]]
            return pd.DataFrame(
                [(name, value, count, count) for name, value, count in rows],
                columns=[FILTER_NAME, FILTER_VALUE, COUNT, USERS],
            ).set_index([FILTER_NAME, FILTER_VALUE])

        with mock.patch.object(
            fetch.elements,
            "get_index_filter_selected_df",
            side_effect=filter_selected_df,
        ):
            df = fetch.get_filter_selected_change({}, *AUGUST_AND_JULY)
        self.assertEqual(
            list(zip(df[FILTER_VALUE], df[COUNT], df[COUNT_CHANGE], strict=True)),
            [("GRU", 3, 0.5)],
        )


LINK = fetch.SYNTHETIC_DIMENSION_CLICKED_LINK["alias"]
CLICKS = fetch.SYNTHETIC_METRIC_CLICKS["alias"]
CLICKS_CHANGE = fetch.SYNTHETIC_METRIC_CLICKS["change_alias"]
DUOS = frozenset({"duos.org"})


def _outbound_link_totals_change(rows_by_start_date, case_insensitive_hosts):
    """Run get_outbound_link_totals_change for August 2026 on stubbed GA4 rows.

    rows_by_start_date maps "2026-08-01" and "2026-07-01" to (page, link, clicks)
    tuples.
    """

    def outbound_links_df(analytics_params):
        return pd.DataFrame(
            rows_by_start_date.get(analytics_params["start_date"], []),
            columns=[PAGE, LINK, CLICKS],
        )

    with mock.patch.object(
        fetch.elements, "get_outbound_links_df", side_effect=outbound_links_df
    ):
        return fetch.get_outbound_link_totals_change(
            {},
            "2026-08-01",
            "2026-08-31",
            "2026-07-01",
            "2026-07-31",
            case_insensitive_hosts=case_insensitive_hosts,
        )


def _clicks_by_link(df):
    return dict(zip(df[LINK], df[CLICKS], strict=True))


class TestOutboundLinkTotals(unittest.TestCase):
    def test_sums_clicks_per_link_across_pages_before_the_change(self):
        rows_by_start_date = {
            "2026-08-01": [
                ("/p1", "https://a.org", 3),
                ("/p2", "https://a.org", 2),
                ("/p1", "https://b.org", 9),
            ],
            # c.org is clicked only in the prior month, so it is left out.
            "2026-07-01": [("/p1", "https://a.org", 4), ("/p1", "https://c.org", 6)],
        }

        # July and August both have 31 days, so the change is not rescaled.
        df = _outbound_link_totals_change(rows_by_start_date, frozenset())
        # Ranked by clicks, not by link, which is the order groupby leaves.
        self.assertEqual(df[LINK].tolist(), ["https://b.org", "https://a.org"])
        self.assertEqual(df[CLICKS].tolist(), [9, 5])
        self.assertAlmostEqual(df[CLICKS_CHANGE].iloc[1], 0.25)

    def test_merges_links_differing_only_in_scheme_and_host_case(self):
        rows = {
            "2026-08-01": [
                ("/p1", "HTTPS://DUOS.ORG/x", 2),
                ("/p1", "https://duos.org/x", 5),
            ]
        }
        df = _outbound_link_totals_change(rows, frozenset())
        self.assertEqual(_clicks_by_link(df), {"https://duos.org/x": 7})

    def test_keeps_user_info_case(self):
        rows = {
            "2026-08-01": [
                ("/p1", "https://User:Secret@EXAMPLE.org/x", 2),
                ("/p1", "https://user:secret@example.org/x", 5),
            ]
        }
        df = _outbound_link_totals_change(rows, frozenset())
        self.assertEqual(
            _clicks_by_link(df),
            {
                "https://User:Secret@EXAMPLE.org/x": 2,
                "https://user:secret@example.org/x": 5,
            },
        )

    def test_merges_path_case_only_for_listed_hosts(self):
        rows = {
            "2026-08-01": [
                ("/p1", "https://duos.org/datalibrary/AnVIL", 20),
                ("/p2", "https://duos.org/datalibrary/anvil", 3),
            ]
        }
        cases = [
            (
                frozenset(),
                {
                    "https://duos.org/datalibrary/AnVIL": 20,
                    "https://duos.org/datalibrary/anvil": 3,
                },
            ),
            (DUOS, {"https://duos.org/datalibrary/AnVIL": 23}),
        ]
        for hosts, expected in cases:
            with self.subTest(hosts=sorted(hosts)):
                df = _outbound_link_totals_change(rows, hosts)
                self.assertEqual(_clicks_by_link(df), expected)

    def test_change_counts_prior_clicks_under_another_spelling(self):
        rows = {
            "2026-08-01": [("/p1", "https://duos.org/datalibrary/AnVIL", 20)],
            "2026-07-01": [("/p1", "https://duos.org/datalibrary/anvil", 10)],
        }
        df = _outbound_link_totals_change(rows, DUOS)
        self.assertEqual(df[LINK].tolist(), ["https://duos.org/datalibrary/AnVIL"])
        self.assertAlmostEqual(df[CLICKS_CHANGE].iloc[0], 1.0)

    def test_tie_shows_first_spelling_in_sort_order(self):
        rows = {
            "2026-08-01": [
                ("/p1", "https://duos.org/datalibrary/anvil", 4),
                ("/p1", "https://duos.org/datalibrary/AnVIL", 4),
            ]
        }
        df = _outbound_link_totals_change(rows, DUOS)
        self.assertEqual(_clicks_by_link(df), {"https://duos.org/datalibrary/AnVIL": 8})

    def test_query_and_fragment_keep_their_case_for_listed_hosts(self):
        rows = {
            "2026-08-01": [
                ("/p1", "https://duos.org/x?id=AbC", 5),
                ("/p1", "https://duos.org/x?id=abc", 4),
                ("/p1", "https://duos.org/x#AbC", 3),
                ("/p1", "https://duos.org/x#abc", 2),
            ]
        }
        df = _outbound_link_totals_change(rows, DUOS)
        self.assertEqual(
            _clicks_by_link(df),
            {
                "https://duos.org/x?id=AbC": 5,
                "https://duos.org/x?id=abc": 4,
                "https://duos.org/x#AbC": 3,
                "https://duos.org/x#abc": 2,
            },
        )


class TestFetchDataCaseInsensitiveLinkHosts(unittest.TestCase):
    def test_passes_hosts_lowercased_as_a_frozenset(self):
        stubs = _stubs()
        _fetch(stubs, case_insensitive_link_hosts=["DUOS.org"], **OPTIONAL_SECTIONS)
        for target in ["get_outbound_link_totals_change", "get_access_requests"]:
            with self.subTest(target):
                self.assertEqual(
                    stubs[target].call_args.kwargs["case_insensitive_hosts"],
                    frozenset({"duos.org"}),
                )

    def test_rejects_a_str_or_an_entry_that_is_not_a_bare_host(self):
        for hosts in [
            "duos.org",
            ["https://duos.org"],
            ["duos.org/datalibrary"],
            ["duos.org:443"],
        ]:
            with self.subTest(hosts=hosts), self.assertRaises(ValueError):
                _fetch(_stubs(), case_insensitive_link_hosts=hosts)


class TestAccessRequests(unittest.TestCase):
    def test_merges_path_case_per_page_only_for_listed_hosts(self):
        df = pd.DataFrame(
            [
                (
                    "outbound_link_clicked",
                    "/p1",
                    "https://duos.org/datalibrary/anvil",
                    20,
                ),
                (
                    "outbound_link_clicked",
                    "/p1",
                    "https://duos.org/datalibrary/AnVIL",
                    3,
                ),
                (
                    "outbound_link_clicked",
                    "/p2",
                    "https://duos.org/datalibrary/anvil",
                    4,
                ),
            ],
            columns=[fetch.DIMENSION_EVENT_NAME["alias"], PAGE, URL, COUNT],
        )
        cases = [
            (
                frozenset(),
                [
                    ("/p1", "https://duos.org/datalibrary/anvil", 20),
                    ("/p2", "https://duos.org/datalibrary/anvil", 4),
                    ("/p1", "https://duos.org/datalibrary/AnVIL", 3),
                ],
            ),
            (
                DUOS,
                [
                    ("/p1", "https://duos.org/datalibrary/anvil", 23),
                    ("/p2", "https://duos.org/datalibrary/anvil", 4),
                ],
            ),
        ]
        for hosts, expected in cases:
            with (
                self.subTest(hosts=sorted(hosts)),
                mock.patch.object(fetch, "get_data_df_from_fields", return_value=df),
            ):
                rows = fetch.get_access_requests(
                    {}, ["duos.org"], case_insensitive_hosts=hosts
                )
                self.assertEqual(
                    [(r["page_path"], r["click_url"], r["count"]) for r in rows],
                    expected,
                )

    def test_tie_shows_first_spelling_in_sort_order(self):
        df = pd.DataFrame(
            [
                (
                    "outbound_link_clicked",
                    "/p1",
                    "https://duos.org/datalibrary/anvil",
                    4,
                ),
                (
                    "outbound_link_clicked",
                    "/p1",
                    "https://duos.org/datalibrary/AnVIL",
                    4,
                ),
            ],
            columns=[fetch.DIMENSION_EVENT_NAME["alias"], PAGE, URL, COUNT],
        )
        with mock.patch.object(fetch, "get_data_df_from_fields", return_value=df):
            rows = fetch.get_access_requests(
                {}, ["duos.org"], case_insensitive_hosts=DUOS
            )
        self.assertEqual(
            rows,
            [
                {
                    "page_path": "/p1",
                    "click_url": "https://duos.org/datalibrary/AnVIL",
                    "count": 8,
                }
            ],
        )


if __name__ == "__main__":
    unittest.main()
