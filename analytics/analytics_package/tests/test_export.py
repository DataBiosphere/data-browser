import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

import pandas as pd
from analytics.static_site.export import export_data

MONTHLY_TRAFFIC_DF = pd.DataFrame(
    {"Month": ["2026-10"], "Users": [1], "Total Pageviews": [2]}
)
TOTAL_FILES = {
    "file_downloads": "file_downloads.json",
    "file_download_events": "file_download_events.json",
}


def _export_totals(total):
    """Run export_data with both download totals set to total; return each file's JSON."""
    data = {
        "monthly_traffic": MONTHLY_TRAFFIC_DF,
        "pageviews": None,
        "outbound": None,
        **dict.fromkeys(TOTAL_FILES, total),
    }
    with tempfile.TemporaryDirectory() as tmp, redirect_stdout(StringIO()):
        export_data(
            data=data,
            config={},
            current_month="2026-10",
            analytics_start="2024-01-01",
            custom_events=[],
            output_dir=tmp,
        )
        return {
            key: json.loads((Path(tmp) / filename).read_text())
            for key, filename in TOTAL_FILES.items()
        }


class ExportTotalsTest(unittest.TestCase):
    def test_turned_off_total_exports_null(self):
        for key, exported in _export_totals(None).items():
            with self.subTest(key):
                self.assertEqual(exported, {"total": None})

    def test_zero_total_exports_zero(self):
        for key, exported in _export_totals(0).items():
            with self.subTest(key):
                self.assertEqual(exported, {"total": 0})


if __name__ == "__main__":
    unittest.main()
