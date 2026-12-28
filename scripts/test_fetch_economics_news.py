"""Offline regression tests for the Study Hub economics news fetcher."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts import fetch_economics_news as news


class FeedParserTests(unittest.TestCase):
    def test_rss_entry_is_parsed_and_classified(self):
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
        self.assertEqual(items[0]["category"], "Inflation & Prices")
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

    def test_pakistan_business_feed_sets_region_and_category(self):
        xml = b"""<?xml version='1.0'?>
        <rss><channel><item>
          <title>PSX shares rally as investors welcome economic reforms</title>
          <link>https://example.org/psx-rally</link>
          <description>Pakistan Stock Exchange gains in active trading.</description>
          <pubDate>Tue, 29 Dec 2026 09:00:00 GMT</pubDate>
        </item></channel></rss>"""
        feed = {
            "name": "Dawn Business",
            "url": "https://example.org/business.xml",
            "region": "Pakistan",
            "default_category": "Business & Corporate",
            "business_feed": True,
        }
        with patch.object(news, "fetch", return_value=xml):
            items = news.parse_feed(feed)
        self.assertEqual(items[0]["region"], "Pakistan")
        self.assertEqual(items[0]["category"], "Financial Markets")

    def test_general_pakistan_feed_filters_unrelated_articles(self):
        xml = b"""<?xml version='1.0'?>
        <rss><channel>
          <item><title>Pakistan cricket team wins series</title><link>https://example.org/cricket</link></item>
          <item><title>Pakistan exports rise as textile shipments improve</title><link>https://example.org/exports</link></item>
        </channel></rss>"""
        feed = {
            "name": "Dawn Pakistan",
            "url": "https://example.org/pakistan.xml",
            "region": "Pakistan",
            "default_category": "Pakistan Economy",
            "business_feed": False,
        }
        with patch.object(news, "fetch", return_value=xml):
            items = news.parse_feed(feed)
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["region"], "Pakistan")
        self.assertEqual(items[0]["category"], "Trade & Exports")

    def test_new_topic_classification(self):
        self.assertEqual(news.classify("PSX shares rally", "KSE-100 rises"), "Financial Markets")
        self.assertEqual(news.classify("FBR tax collection misses target", ""), "Taxation & Fiscal Policy")
        self.assertEqual(news.classify("Power tariff and circular debt", ""), "Energy & Commodities")
        self.assertEqual(news.classify("Textile exports increase", ""), "Trade & Exports")

    def test_empty_feed_is_reported_as_failure(self):
        with patch.object(news, "fetch", return_value=b"<rss><channel /></rss>"):
            with self.assertRaises(news.FeedError):
                news.parse_feed({"name": "Empty", "url": "https://example.org/rss"})

    def test_missing_date_is_not_fabricated(self):
        self.assertIsNone(news.parse_date("not a valid date"))
        self.assertIsNone(news.parse_date(""))

    def test_non_http_links_are_rejected(self):
        self.assertIsNone(news.normalize_link("javascript:alert(1)"))


class UpdateSafetyTests(unittest.TestCase):
    def test_all_feed_failures_leave_all_outputs_unchanged(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory) / "public" / "data" / "economics-news.json"
            dist = Path(directory) / "dist" / "data" / "economics-news.json"
            public.parent.mkdir(parents=True)
            dist.parent.mkdir(parents=True)
            original = '{"fetchedAt":"old","articles":[]}'
            public.write_text(original, encoding="utf-8")
            dist.write_text(original, encoding="utf-8")
            with (
                patch.object(news, "OUTPUTS", [public, dist]),
                patch.object(news, "FEEDS", [{"name": "Unavailable", "url": "https://example.org/rss"}]),
                patch.object(news, "parse_feed", side_effect=OSError("offline")),
            ):
                self.assertEqual(news.main(), 1)
            self.assertEqual(public.read_text(encoding="utf-8"), original)
            self.assertEqual(dist.read_text(encoding="utf-8"), original)

    def test_success_updates_public_and_dist_with_source_status(self):
        with tempfile.TemporaryDirectory() as directory:
            public = Path(directory) / "public" / "data" / "economics-news.json"
            dist = Path(directory) / "dist" / "data" / "economics-news.json"
            public.parent.mkdir(parents=True)
            dist.parent.mkdir(parents=True)
            fresh = {
                "id": "https://example.org/new",
                "title": "New inflation report",
                "summary": "Consumer price index",
                "link": "https://example.org/new",
                "source": "Working publisher",
                "publishedAt": "2026-12-29T10:00:00+00:00",
                "category": "Inflation",
            }
            with (
                patch.object(news, "OUTPUTS", [public, dist]),
                patch.object(news, "FEEDS", [
                    {"name": "Working", "url": "https://working.example/rss"},
                    {"name": "Unavailable", "url": "https://down.example/rss"},
                ]),
                patch.object(news, "parse_feed", side_effect=[[fresh], OSError("offline")]),
            ):
                self.assertEqual(news.main(), 0)
            public_data = json.loads(public.read_text(encoding="utf-8"))
            dist_data = json.loads(dist.read_text(encoding="utf-8"))
            self.assertEqual(public_data, dist_data)
            self.assertEqual(public_data["articles"][0]["link"], fresh["link"])
            self.assertEqual(public_data["feedStatus"]["successful"], 1)
            self.assertEqual(public_data["feedStatus"]["failed"], ["Unavailable"])
            self.assertEqual(public_data["latestArticleAt"], fresh["publishedAt"])


if __name__ == "__main__":
    unittest.main()
