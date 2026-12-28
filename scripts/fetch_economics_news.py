#!/usr/bin/env python3
"""Fetch economics headlines from publisher RSS/Atom feeds.

No paid news API or third-party Python package is used. GitHub Actions runs
this script on a schedule and commits the generated JSON for the static site.
"""
from __future__ import annotations

import email.utils
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlparse, urlunparse

ROOT = Path(__file__).resolve().parents[1]
OUTPUTS = [
    ROOT / "public" / "data" / "economics-news.json",
    ROOT / "dist" / "data" / "economics-news.json",
]
MAX_ARTICLES = 150
RETENTION_DAYS = 45
REQUEST_TIMEOUT = 25
RETRIES = 2

# Publisher RSS/Atom endpoints. BIS and BOJ URLs are linked from their official
# RSS pages. NBER provides a specialist economics working-paper feed.
FEEDS = [
    {"name": "Federal Reserve", "url": "https://www.federalreserve.gov/feeds/press_all.xml"},
    {"name": "European Central Bank", "url": "https://www.ecb.europa.eu/rss/press.html"},
    {"name": "Bank for International Settlements", "url": "https://www.bis.org/doclist/all_pressrels.rss"},
    {"name": "Bank of Japan", "url": "https://www.boj.or.jp/en/rss/whatsnew.xml"},
    {"name": "International Monetary Fund", "url": "https://www.imf.org/en/News/rss?language=eng"},
    {"name": "NBER Working Papers", "url": "https://back.nber.org/rss/newefg.xml"},
]

HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; StudyHubEconomicsUpdates/2.0; +https://github.com/IntjOdyssey/study-hub-website)",
    "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
    "Accept-Language": "en-US,en;q=0.9",
}


class FeedError(Exception):
    """Raised when a publisher response is not a usable RSS/Atom feed."""


def clean_text(value: str | None, limit: int = 420) -> str:
    if not value:
        return ""
    value = re.sub(r"<[^>]+>", " ", value)
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()[:limit]


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1].lower()


def child_text(element: ET.Element, *names: str) -> str:
    wanted = {name.lower() for name in names}
    for child in element.iter():
        if child is element or local_name(child.tag) not in wanted:
            continue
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
    return child_text(entry, "link", "guid")


def parse_date(value: str) -> str | None:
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
    return urlunparse((parsed.scheme, parsed.netloc, parsed.path, parsed.params, parsed.query, ""))


def classify(title: str, summary: str) -> str:
    text = f"{title} {summary}".lower()
    if any(term in text for term in (
        "pakistan", "state bank of pakistan", "sbp", "pakistani rupee",
        "remittance", "pakistan's economy", "pakistan economy",
    )):
        return "Pakistan Economy"
    if any(term in text for term in (
        "inflation", "consumer price", "consumer prices", "cpi",
        "producer price", "cost of living",
    )):
        return "Inflation"
    if any(term in text for term in (
        "monetary policy", "interest rate", "policy rate", "central bank",
        "federal funds rate", "fomc", "quantitative easing", "money supply",
    )):
        return "Monetary Policy"
    if any(term in text for term in (
        "trade", "export", "exports", "import", "imports", "tariff",
        "customs", "trade agreement", "current account",
    )):
        return "Trade"
    return "Global Economy"


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=REQUEST_TIMEOUT) as response:
        content_type = response.headers.get("Content-Type", "")
        payload = response.read()
    if not payload:
        raise FeedError("empty response")
    # Catch common HTML error pages returned with HTTP 200.
    prefix = payload.lstrip()[:300].lower()
    if b"<html" in prefix or b"<!doctype html" in prefix:
        raise FeedError(f"received HTML instead of RSS/Atom ({content_type})")
    return payload


def parse_feed(feed: dict) -> list[dict]:
    last_error: Exception | None = None
    payload = None
    for attempt in range(RETRIES + 1):
        try:
            payload = fetch(feed["url"])
            break
        except (urllib.error.URLError, TimeoutError, OSError, FeedError) as exc:
            last_error = exc
            if attempt < RETRIES:
                time.sleep(1.5 * (attempt + 1))
    if payload is None:
        raise FeedError(str(last_error or "request failed"))

    try:
        root = ET.fromstring(payload)
    except ET.ParseError as exc:
        raise FeedError(f"invalid XML: {exc}") from exc

    entries = [
        element for element in root.iter()
        if local_name(element.tag) in {"item", "entry"}
    ]
    if not entries:
        raise FeedError("valid XML returned, but no RSS item/Atom entry was found")

    results: list[dict] = []
    for entry in entries:
        title = clean_text(child_text(entry, "title"), 220)
        link = normalize_link(entry_link(entry))
        summary = clean_text(
            child_text(entry, "description", "summary", "content", "encoded", "abstract"),
            420,
        )
        published_raw = child_text(
            entry, "pubdate", "published", "updated", "date", "issued", "created"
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

    if not results:
        raise FeedError("feed contained entries, but none had a valid title and HTTP(S) link")
    return results


def read_previous_articles() -> list[dict]:
    # Prefer the public source; fall back to a tracked dist copy if needed.
    for output in OUTPUTS:
        if not output.exists():
            continue
        try:
            payload = json.loads(output.read_text(encoding="utf-8"))
            articles = payload.get("articles", [])
            if isinstance(articles, list):
                return articles
        except (OSError, json.JSONDecodeError, AttributeError):
            continue
    return []


def article_timestamp(article: dict) -> datetime:
    parsed = parse_date(str(article.get("publishedAt") or ""))
    return datetime.fromisoformat(parsed) if parsed else datetime.min.replace(tzinfo=timezone.utc)


def main() -> int:
    for output in OUTPUTS:
        output.parent.mkdir(parents=True, exist_ok=True)

    previous = read_previous_articles()
    merged: dict[str, dict] = {}
    for article in previous:
        if isinstance(article, dict) and article.get("link"):
            normalized = normalize_link(str(article["link"]))
            if normalized:
                saved = dict(article)
                saved["link"] = normalized
                saved["id"] = normalized
                merged[normalized] = saved

    source_status: list[dict] = []
    successful_feeds = 0
    failed_feeds = []

    for feed in FEEDS:
        checked_at = datetime.now(timezone.utc).isoformat()
        try:
            items = parse_feed(feed)
            successful_feeds += 1
            newest = max(
                (article_timestamp(item) for item in items),
                default=datetime.min.replace(tzinfo=timezone.utc),
            )
            for article in items:
                merged[article["link"]] = article
            source_status.append({
                "name": feed["name"],
                "status": "ok",
                "articleCount": len(items),
                "newestArticleAt": newest.isoformat() if newest.year > 1 else None,
                "checkedAt": checked_at,
            })
            print(f"OK: {feed['name']} — {len(items)} articles")
        except (FeedError, urllib.error.URLError, TimeoutError, OSError, ValueError) as exc:
            failed_feeds.append(feed["name"])
            source_status.append({
                "name": feed["name"],
                "status": "failed",
                "error": str(exc)[:240],
                "checkedAt": checked_at,
            })
            print(f"FAILED: {feed['name']} — {exc}")

    # Do not publish a false success if every live source failed.
    if successful_feeds == 0:
        print("ERROR: all publisher feeds failed; existing news JSON was not changed.")
        return 1

    cutoff = datetime.now(timezone.utc) - timedelta(days=RETENTION_DAYS)
    articles = [
        article for article in merged.values()
        if article_timestamp(article) == datetime.min.replace(tzinfo=timezone.utc)
        or article_timestamp(article) >= cutoff
    ]
    articles.sort(key=article_timestamp, reverse=True)
    articles = articles[:MAX_ARTICLES]

    dated_articles = [article_timestamp(item) for item in articles if article_timestamp(item).year > 1]
    latest_article_at = max(dated_articles).isoformat() if dated_articles else None

    payload = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "latestArticleAt": latest_article_at,
        "feedStatus": {
            "configured": len(FEEDS),
            "successful": successful_feeds,
            "failed": failed_feeds,
            "sources": source_status,
        },
        "articles": articles,
    }

    serialized = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    # Write public and tracked dist copy atomically. If dist is not present,
    # only public is written; Vite will copy it during the next build.
    for output in OUTPUTS:
        if output.parent.exists() and (output.parent.name == "data" or output.parent.parent.exists()):
            temporary = output.with_suffix(".json.tmp")
            temporary.write_text(serialized, encoding="utf-8")
            temporary.replace(output)

    print(
        f"Updated {len(articles)} articles; "
        f"{successful_feeds}/{len(FEEDS)} feeds successful; "
        f"latest article: {latest_article_at or 'undated'}."
    )
    if failed_feeds:
        print("Some feeds failed; recent previous articles from those sources were retained.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
