#!/usr/bin/env python3
"""Fetch public economics RSS/Atom feeds and write a compact JSON index.

No external Python packages are required. The script runs in GitHub Actions.
"""
from __future__ import annotations

import email.utils
import html
import json
import re
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "data" / "economics-news.json"
MAX_ARTICLES = 100

FEEDS = [
    {
        "name": "International Monetary Fund",
        "url": "https://www.imf.org/en/News/rss?language=eng",
        "kind": "rss",
    },
    {
        "name": "Federal Reserve",
        "url": "https://www.federalreserve.gov/feeds/press_all.xml",
        "kind": "rss",
    },
    {
        "name": "European Central Bank",
        "url": "https://www.ecb.europa.eu/rss/press.html",
        "kind": "rss",
    },
    {
        "name": "Bank for International Settlements",
        "url": "https://www.bis.org/rss/mediapress.xml",
        "kind": "rss",
    },
    {
        "name": "World Bank Blogs",
        "url": "https://blogs.worldbank.org/rss.xml",
        "kind": "rss",
    },
]

HEADERS = {
    "User-Agent": "StudyHubEconomicsUpdates/1.0 (+https://github.com/IntjOdyssey/study-hub-website)",
    "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8",
}


def clean_text(value: str | None, limit: int = 420) -> str:
    if not value:
        return ""
    value = re.sub(r"<[^>]+>", " ", value)
    value = html.unescape(value)
    value = re.sub(r"\s+", " ", value).strip()
    return value[:limit]


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()


def child_text(element: ET.Element, *names: str) -> str:
    wanted = {name.lower() for name in names}
    for child in element.iter():
        if child is element:
            continue
        if local_name(child.tag) in wanted and child.text:
            return child.text.strip()
    return ""


def entry_link(entry: ET.Element) -> str:
    for child in list(entry):
        if local_name(child.tag) == "link":
            href = child.attrib.get("href")
            if href:
                return href.strip()
            if child.text:
                return child.text.strip()
    return child_text(entry, "link")


def parse_date(value: str) -> str:
    if not value:
        return datetime.now(timezone.utc).isoformat()
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.astimezone(timezone.utc).isoformat()
    except (TypeError, ValueError, OverflowError):
        try:
            return datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(timezone.utc).isoformat()
        except ValueError:
            return datetime.now(timezone.utc).isoformat()


def classify(title: str, summary: str, source: str) -> str:
    text = f"{title} {summary} {source}".lower()
    if any(word in text for word in ("pakistan", "state bank", "sbp", "rupee", "remittance")):
        return "Pakistan Economy"
    if any(word in text for word in ("inflation", "consumer price", "cpi", "prices")):
        return "Inflation"
    if any(word in text for word in ("monetary policy", "interest rate", "central bank", "policy rate", "federal reserve", "ecb")):
        return "Monetary Policy"
    if any(word in text for word in ("trade", "export", "import", "tariff", "customs")):
        return "Trade"
    return "Global Economy"


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=25) as response:
        return response.read()


def parse_feed(feed: dict) -> list[dict]:
    if feed["kind"] == "html":
        # SBP currently publishes press releases as a regular web page, not a
        # verified RSS endpoint. Keep it out of the RSS parser until an RSS
        # endpoint is officially published.
        return []

    payload = fetch(feed["url"])
    root = ET.fromstring(payload)
    entries = [
        element for element in root.iter()
        if local_name(element.tag) in {"item", "entry"}
    ]

    results = []
    for entry in entries:
        title = clean_text(child_text(entry, "title"), 220)
        link = entry_link(entry)
        summary = clean_text(child_text(entry, "description", "summary", "content", "encoded"), 420)
        published = child_text(entry, "pubdate", "published", "updated", "date")
        if not title or not link:
            continue

        parsed_url = urlparse(link)
        if parsed_url.scheme not in {"http", "https"}:
            continue

        results.append({
            "id": link,
            "title": title,
            "summary": summary,
            "link": link,
            "source": feed["name"],
            "publishedAt": parse_date(published),
            "category": classify(title, summary, feed["name"]),
        })
    return results


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    all_articles: dict[str, dict] = {}

    for feed in FEEDS:
        try:
            for article in parse_feed(feed):
                all_articles[article["link"]] = article
            print(f"Fetched: {feed['name']}")
        except (urllib.error.URLError, TimeoutError, ET.ParseError, OSError, ValueError) as exc:
            print(f"Feed unavailable: {feed['name']}: {exc}")

    # Retain the previous data if every remote feed failed in this run.
    if not all_articles and OUTPUT.exists():
        print("No feed succeeded; keeping the previous news file unchanged.")
        return

    articles = sorted(
        all_articles.values(),
        key=lambda item: item["publishedAt"],
        reverse=True,
    )[:MAX_ARTICLES]

    payload = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "articles": articles,
    }
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(articles)} articles to {OUTPUT}")


if __name__ == "__main__":
    main()
