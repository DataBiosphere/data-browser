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
    ("elements.get_page_views_change", "pageviews"),
    ("get_outbound_link_totals_change", "outbound links"),
    ("elements.get_index_filter_selected_change", "filter selections"),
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
        "elements.get_page_views_change": mock.Mock(return_value=None),
        "get_outbound_link_totals_change": mock.Mock(return_value="OUTBOUND"),
        "elements.get_index_filter_selected_change": mock.Mock(return_value="FILTERS"),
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
            (
                "filter_selections",
                "elements.get_index_filter_selected_change",
                "filter_selected",
            ),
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


class TestOutboundLinkTotals(unittest.TestCase):
    def test_sums_clicks_per_link_across_pages_before_the_change(self):
        link = fetch.SYNTHETIC_DIMENSION_CLICKED_LINK["alias"]
        clicks = fetch.SYNTHETIC_METRIC_CLICKS["alias"]
        clicks_change = fetch.SYNTHETIC_METRIC_CLICKS["change_alias"]
        rows_by_start_date = {
            "2026-08-01": [
                ("/p1", "https://a.org", 3),
                ("/p2", "https://a.org", 2),
                ("/p1", "https://b.org", 9),
            ],
            # c.org is clicked only in the prior month, so it is left out.
            "2026-07-01": [("/p1", "https://a.org", 4), ("/p1", "https://c.org", 6)],
        }

        def outbound_links_df(analytics_params):
            return pd.DataFrame(
                rows_by_start_date[analytics_params["start_date"]],
                columns=[PAGE, link, clicks],
            )

        with mock.patch.object(
            fetch.elements, "get_outbound_links_df", side_effect=outbound_links_df
        ):
            # July and August both have 31 days, so the change is not rescaled.
            df = fetch.get_outbound_link_totals_change(
                {}, "2026-08-01", "2026-08-31", "2026-07-01", "2026-07-31"
            )
        # Ranked by clicks, not by link, which is the order groupby leaves.
        self.assertEqual(df[link].tolist(), ["https://b.org", "https://a.org"])
        self.assertEqual(df[clicks].tolist(), [9, 5])
        self.assertAlmostEqual(df[clicks_change].iloc[1], 0.25)


if __name__ == "__main__":
    unittest.main()
