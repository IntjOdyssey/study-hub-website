"""Offline tests for the Study Hub economics news fetcher."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import xml.etree.ElementTree as ET

from scripts import fetch_economics_news as news


class FeedParserTests(unittest.TestCase):
    def test_rss_entry_is_parsed_and_classified_by_content(self):
        xml = b"""<?xml version='1.0'?>
        <rss><channel><item>
          <title>Pakistan inflation falls in November</title>
          <link>https://example.org/story#top</link>
          <description>Consumer price index data.</description>
          <pubDate>Mon, 01 Dec 2026 09:00:00 GMT</pubDate>
        </item></channel></rss>"""
        with patch.object(news, "fetch", return_value=xml):
            items = news.parse_feed({"name": "Federal Reserve", "url": "https://example.org/rss"})
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["category"], "Pakistan Economy")
        self.assertEqual(items[0]["link"], "https://example.org/story")
        self.assertEqual(items[0]["publishedAt"], "2026-12-01T09:00:00+00:00")

    def test_atom_entry_is_parsed(self):
        xml = b"""<?xml version='1.0'?>
        <feed xmlns='http://www.w3.org/2005/Atom'><entry>
          <title>Central bank announces monetary policy decision</title>
          <link href='https://example.org/policy' rel='alternate'/>
          <updated>2026-12-02T10:30:00Z</updated>
          <summary>Policy rate remains unchanged.</summary>
        </entry></feed>"""
        with patch.object(news, "fetch", return_value=xml):
            items = news.parse_feed({"name": "Publisher", "url": "https://example.org/atom"})
        self.assertEqual(items[0]["category"], "Monetary Policy")
        self.assertEqual(items[0]["publishedAt"], "2026-12-02T10:30:00+00:00")

    def test_missing_date_is_not_fabricated(self):
        self.assertIsNone(news.parse_date("not a valid date"))
        self.assertIsNone(news.parse_date(""))

    def test_non_http_links_are_rejected(self):
        self.assertIsNone(news.normalize_link("javascript:alert(1)"))


class UpdateSafetyTests(unittest.TestCase):
    def test_all_feed_failures_leave_previous_json_unchanged(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "economics-news.json"
            original = '{"fetchedAt":"old","articles":[]}'
            output.write_text(original, encoding="utf-8")
            with (
                patch.object(news, "OUTPUT", output),
                patch.object(news, "FEEDS", [{"name": "Unavailable", "url": "https://example.org/rss"}]),
                patch.object(news, "parse_feed", side_effect=OSError("offline")),
            ):
                self.assertEqual(news.main(), 1)
            self.assertEqual(output.read_text(encoding="utf-8"), original)

    def test_partial_success_retains_previous_publisher_articles(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "economics-news.json"
            previous_article = {
                "id": "https://old.example/story",
                "title": "Older but recent economics report",
                "summary": "",
                "link": "https://old.example/story",
                "source": "Previously available publisher",
                "publishedAt": "2026-12-28T10:00:00+00:00",
                "category": "Global Economy",
            }
            output.write_text(json.dumps({"articles": [previous_article]}), encoding="utf-8")
            fresh_article = {
                "id": "https://new.example/story",
                "title": "New report",
                "summary": "",
                "link": "https://new.example/story",
                "source": "Working publisher",
                "publishedAt": "2026-12-29T10:00:00+00:00",
                "category": "Global Economy",
            }
            with (
                patch.object(news, "OUTPUT", output),
                patch.object(news, "FEEDS", [
                    {"name": "Working", "url": "https://working.example/rss"},
                    {"name": "Unavailable", "url": "https://down.example/rss"},
                ]),
                patch.object(news, "parse_feed", side_effect=[[fresh_article], OSError("offline")]),
            ):
                self.assertEqual(news.main(), 0)
            payload = json.loads(output.read_text(encoding="utf-8"))
            links = {item["link"] for item in payload["articles"]}
            self.assertEqual(links, {"https://old.example/story", "https://new.example/story"})
            self.assertEqual(payload["feedStatus"]["successful"], 1)
            self.assertEqual(payload["feedStatus"]["failed"], ["Unavailable"])


if __name__ == "__main__":
    unittest.main()
