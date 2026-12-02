import datetime as dt
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import xml.etree.ElementTree as ET

SPEC = importlib.util.spec_from_file_location("discover_ideas", Path(__file__).parents[1] / "scripts" / "discover_ideas.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)

class DiscoveryTests(unittest.TestCase):
    def test_clean_removes_markup_and_bounds_text(self):
        self.assertEqual(MODULE.clean("<p>Hello&nbsp;world</p>"), "Hello world")
        self.assertEqual(len(MODULE.clean("x" * 1000, 40)), 40)

    def test_parse_date_handles_rss_and_iso(self):
        self.assertIsNotNone(MODULE.parse_date("Tue, 02 Dec 2026 08:00:00 +0000"))
        self.assertIsNotNone(MODULE.parse_date("2026-12-02T08:00:00Z"))
        self.assertIsNone(MODULE.parse_date("not-a-date"))

    def test_rss_parser_keeps_provenance(self):
        xml = b"""<rss version="2.0"><channel><item><title>Test idea</title><link>https://example.org/paper</link><description>&lt;p&gt;An abstract.&lt;/p&gt;</description><pubDate>Tue, 02 Dec 2026 08:00:00 +0000</pubDate><author>Jane Doe</author></item></channel></rss>"""
        class Response:
            def __enter__(self): return self
            def __exit__(self, *args): return False
            def read(self, limit): return xml
        with patch.object(MODULE.urllib.request, "urlopen", return_value=Response()):
            result = MODULE.collect_feed({"id":"test","name":"Test Feed","url":"https://example.org/rss","topic":"Test","kind":"paper"}, dt.datetime(2026,12,1,tzinfo=dt.timezone.utc), 10)
        self.assertEqual(len(result), 1)
        self.assertEqual(result[0]["title"], "Test idea")
        self.assertEqual(result[0]["author"], "Jane Doe")
        self.assertEqual(result[0]["url"], "https://example.org/paper")
        self.assertTrue(result[0]["id"].startswith("discovery-"))

    def test_bad_feed_date_does_not_discard_item(self):
        xml = b"""<rss><channel><item><title>Undated</title><link>https://example.org/x</link><pubDate>unknown</pubDate></item></channel></rss>"""
        class Response:
            def __enter__(self): return self
            def __exit__(self, *args): return False
            def read(self, limit): return xml
        with patch.object(MODULE.urllib.request, "urlopen", return_value=Response()):
            result = MODULE.collect_feed({"id":"test","name":"Test","url":"https://example.org/rss"}, dt.datetime(2026,12,1,tzinfo=dt.timezone.utc), 10)
        self.assertEqual(len(result), 1)

if __name__ == "__main__":
    unittest.main()
