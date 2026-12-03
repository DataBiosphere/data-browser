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

# (patch target on fetch, note name) for every query fetch_data wraps.
QUERIES = [
    ("elements.get_page_views_over_time_df", "monthly traffic"),
    ("elements.get_page_views_change", "pageviews"),
    ("elements.get_outbound_links_change", "outbound links"),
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
        "elements.get_outbound_links_change": mock.Mock(return_value="OUTBOUND"),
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


if __name__ == "__main__":
    unittest.main()
