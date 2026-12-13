import tempfile
import unittest
from contextlib import ExitStack, redirect_stdout
from io import StringIO
from pathlib import Path
from unittest import mock

from analytics.static_site import generator

FLAGS = ["filter_selections", "file_downloads", "file_download_events"]


def _fetch_data_kwargs(**kwargs):
    """Run generate_site with kwargs and return the kwargs fetch_data received."""
    with ExitStack() as stack, tempfile.TemporaryDirectory() as tmp:
        stack.enter_context(redirect_stdout(StringIO()))
        stack.enter_context(mock.patch.object(generator, "write_page"))
        stack.enter_context(mock.patch.object(generator, "export_data"))
        fetch_data = stack.enter_context(mock.patch.object(generator, "fetch_data"))
        generator.generate_site(
            ga_authentication=None,
            config={"site_title": "Test"},
            property_id="1",
            current_month="2026-10",
            analytics_start="2024-01-01",
            output_dir=tmp,
            **kwargs,
        )
        return fetch_data.call_args.kwargs


def _fetch_flags(**flags):
    """Run generate_site with flags and return the flag values fetch_data received."""
    kwargs = _fetch_data_kwargs(**flags)
    return {flag: kwargs[flag] for flag in FLAGS}


class GenerateSiteFlagsTest(unittest.TestCase):
    def test_each_flag_reaches_fetch_data(self):
        for flag in FLAGS:
            with self.subTest(flag):
                expected = {name: name != flag for name in FLAGS}
                self.assertEqual(_fetch_flags(**{flag: False}), expected)

    def test_case_insensitive_link_hosts_reaches_fetch_data(self):
        kwargs = _fetch_data_kwargs(case_insensitive_link_hosts=["duos.org"])
        self.assertEqual(kwargs["case_insensitive_link_hosts"], ["duos.org"])


class WritePageTest(unittest.TestCase):
    def test_writes_the_page_with_its_stylesheet_and_script(self):
        with tempfile.TemporaryDirectory() as tmp, redirect_stdout(StringIO()):
            generator.write_page({"site_title": "Test"}, tmp)
            output = Path(tmp)
            self.assertIn("<title>Test</title>", (output / "index.html").read_text())
            for asset in ["analytics.css", "analytics.js"]:
                with self.subTest(asset):
                    self.assertEqual(
                        (output / asset).read_bytes(),
                        (generator.TEMPLATE_DIR / asset).read_bytes(),
                    )

    def test_keeps_each_toggletip_with_its_word_using_findable_ui_nowrap(self):
        with tempfile.TemporaryDirectory() as tmp, redirect_stdout(StringIO()):
            generator.write_page({"site_title": "Test"}, tmp)
            output = Path(tmp)
            page = (output / "index.html").read_text()
            self.assertIn('<span class="fui-nowrap">', page)
            self.assertNotIn("stat-label-nowrap", page)
            self.assertIn(".fui-nowrap {", (output / "analytics.css").read_text())


if __name__ == "__main__":
    unittest.main()
