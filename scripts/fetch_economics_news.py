#!/usr/bin/env python3
"""Fetch official economics RSS/Atom feeds and update the public news index.

Uses only Python's standard library. No news API key or third-party Python
package is required. Scheduled execution is provided by GitHub Actions.
"""
from __future__ import annotations

import email.utils
import html
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlparse, urlunparse

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "data" / "economics-news.json"
MAX_ARTICLES = 150
RETENTION_DAYS = 45
REQUEST_TIMEOUT = 30

# Primary publisher feeds. These are public RSS/Atom endpoints, not news APIs.
FEEDS = [
    {
        "name": "International Monetary Fund",
        "url": "https://www.imf.org/en/News/rss?language=eng",
    },
    {
        "name": "Federal Reserve",
        "url": "https://www.federalreserve.gov/feeds/press_all.xml",
    },
    {
        "name": "European Central Bank",
        "url": "https://www.ecb.europa.eu/rss/press.html",
    },
    {
        "name": "Bank for International Settlements",
        "url": "https://www.bis.org/rss/mediapress.xml",
    },
    {
        "name": "World Bank Blogs",
        "url": "https://blogs.worldbank.org/rss.xml",
    },
]

HEADERS = {
    "User-Agent": "StudyHubEconomicsUpdates/1.1 (public RSS reader; educational project)",
    "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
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
        if child is element or local_name(child.tag) not in wanted:
            continue
        # itertext also handles Atom content elements containing XHTML.
        value = " ".join(part.strip() for part in child.itertext() if part.strip())
        if value:
            return value
    return ""


def entry_link(entry: ET.Element) -> str:
    for child in list(entry):
        if local_name(child.tag) != "link":
            continue
        href = child.attrib.get("href")
        rel = child.attrib.get("rel", "alternate")
        if href and rel in {"alternate", ""}:
            return href.strip()
        if child.text and child.text.strip():
            return child.text.strip()
    return child_text(entry, "link")


def parse_date(value: str) -> str | None:
    """Return an ISO timestamp, or None when the publisher supplied no date."""
    if not value:
        return None
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.astimezone(timezone.utc).isoformat()
    except (TypeError, ValueError, OverflowError):
        pass
    try:
        parsed = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.astimezone(timezone.utc).isoformat()
    except (TypeError, ValueError, OverflowError):
        return None


def normalize_link(link: str) -> str | None:
    parsed = urlparse(link.strip())
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        return None
    # Drop fragments: they do not identify a different article.
    return urlunparse((parsed.scheme, parsed.netloc, parsed.path, parsed.params, parsed.query, ""))


def classify(title: str, summary: str) -> str:
    """Classify by article content; never infer category from publisher name."""
    text = f"{title} {summary}".lower()

    pakistan_terms = (
        "pakistan", "state bank of pakistan", "sbp", "pakistani rupee",
        "remittance", "pakistan's economy", "pakistan economy",
    )
    inflation_terms = (
        "inflation", "consumer price", "consumer prices", "cpi",
        "producer price", "cost of living",
    )
    monetary_terms = (
        "monetary policy", "interest rate", "policy rate", "central bank",
        "federal funds rate", "fomc", "quantitative easing", "money supply",
    )
    trade_terms = (
        "trade", "export", "exports", "import", "imports", "tariff",
        "customs", "trade agreement", "current account",
    )

    if any(term in text for term in pakistan_terms):
        return "Pakistan Economy"
    if any(term in text for term in inflation_terms):
        return "Inflation"
    if any(term in text for term in monetary_terms):
        return "Monetary Policy"
    if any(term in text for term in trade_terms):
        return "Trade"
    return "Global Economy"


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=REQUEST_TIMEOUT) as response:
        return response.read()


def parse_feed(feed: dict) -> list[dict]:
    payload = fetch(feed["url"])
    root = ET.fromstring(payload)
    entries = [
        element for element in root.iter()
        if local_name(element.tag) in {"item", "entry"}
    ]

    results: list[dict] = []
    for entry in entries:
        title = clean_text(child_text(entry, "title"), 220)
        link = normalize_link(entry_link(entry))
        summary = clean_text(
            child_text(entry, "description", "summary", "content", "encoded"),
            420,
        )
        published_raw = child_text(
            entry, "pubdate", "published", "updated", "date", "issued"
        )
        published = parse_date(published_raw)

        if not title or not link:
            continue

        results.append({
            "id": link,
            "title": title,
            "summary": summary,
            "link": link,
            "source": feed["name"],
            "publishedAt": published,
            "category": classify(title, summary),
        })
    return results


def read_previous_articles() -> list[dict]:
    if not OUTPUT.exists():
        return []
    try:
        payload = json.loads(OUTPUT.read_text(encoding="utf-8"))
        articles = payload.get("articles", [])
        return articles if isinstance(articles, list) else []
    except (OSError, json.JSONDecodeError, AttributeError):
        print("Warning: previous news file could not be read; rebuilding it." )
        return []


def article_timestamp(article: dict) -> datetime:
    parsed = parse_date(str(article.get("publishedAt") or ""))
    if parsed:
        return datetime.fromisoformat(parsed)
    # Undated publisher entries are retained but sorted after dated items.
    return datetime.min.replace(tzinfo=timezone.utc)


def main() -> int:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    previous = read_previous_articles()
    fetched_by_link: dict[str, dict] = {}
    successful_feeds = 0
    failed_feeds: list[str] = []

    for feed in FEEDS:
        try:
            items = parse_feed(feed)
            successful_feeds += 1
            for article in items:
                fetched_by_link[article["link"]] = article
            print(f"OK: {feed['name']} — {len(items)} articles")
        except (
            urllib.error.URLError, TimeoutError, ET.ParseError,
            OSError, ValueError,
        ) as exc:
            failed_feeds.append(feed["name"])
            print(f"FAILED: {feed['name']} — {exc}")

    # A fully failed run must not replace a healthy public feed with an empty file.
    if successful_feeds == 0:
        print("ERROR: all publisher feeds failed; previous JSON remains unchanged.")
        return 1

    # Merge with the previous snapshot so one temporarily unavailable publisher
    # does not make its existing headlines disappear from the site.
    merged: dict[str, dict] = {}
    for article in previous:
        if isinstance(article, dict) and article.get("link"):
            normalized = normalize_link(str(article["link"]))
            if normalized:
                article["link"] = normalized
                article["id"] = normalized
                merged[normalized] = article
    merged.update(fetched_by_link)

    cutoff = datetime.now(timezone.utc) - timedelta(days=RETENTION_DAYS)
    retained = []
    for article in merged.values():
        published = article_timestamp(article)
        if published == datetime.min.replace(tzinfo=timezone.utc) or published >= cutoff:
            retained.append(article)

    articles = sorted(
        retained,
        key=article_timestamp,
        reverse=True,
    )[:MAX_ARTICLES]

    payload = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "feedStatus": {
            "configured": len(FEEDS),
            "successful": successful_feeds,
            "failed": failed_feeds,
        },
        "articles": articles,
    }

    temporary = OUTPUT.with_suffix(".json.tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    temporary.replace(OUTPUT)

    print(
        f"Updated {OUTPUT}: {len(articles)} articles; "
        f"{successful_feeds}/{len(FEEDS)} feeds successful."
    )
    if failed_feeds:
        print("Warning: some feeds failed; their previous articles were retained.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
