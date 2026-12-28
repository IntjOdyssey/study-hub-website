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
    # Pakistan publishers — high-volume business and national reporting.
    {"name": "Dawn Business", "url": "https://www.dawn.com/feeds/business", "region": "Pakistan", "default_category": "Business & Corporate", "business_feed": True},
    {"name": "Dawn Pakistan", "url": "https://www.dawn.com/feeds/pakistan/", "region": "Pakistan", "default_category": "Pakistan Economy", "business_feed": False},
    {"name": "Business Recorder", "url": "https://www.brecorder.com/feeds/latest-news", "region": "Pakistan", "default_category": "Business & Corporate", "business_feed": True},
    {"name": "Express Tribune Business", "url": "https://tribune.com.pk/feed/business", "region": "Pakistan", "default_category": "Business & Corporate", "business_feed": True},
    {"name": "Express Tribune Pakistan", "url": "https://tribune.com.pk/feed/pakistan", "region": "Pakistan", "default_category": "Pakistan Economy", "business_feed": False},

    # International institutions and research publishers.
    {"name": "Federal Reserve", "url": "https://www.federalreserve.gov/feeds/press_all.xml", "region": "Global"},
    {"name": "European Central Bank", "url": "https://www.ecb.europa.eu/rss/press.html", "region": "Global"},
    {"name": "Bank for International Settlements", "url": "https://www.bis.org/doclist/all_pressrels.rss", "region": "Global"},
    {"name": "Bank of Japan", "url": "https://www.boj.or.jp/en/rss/whatsnew.xml", "region": "Global"},
    {"name": "International Monetary Fund", "url": "https://www.imf.org/en/News/rss?language=eng", "region": "Global"},
    {"name": "NBER Working Papers", "url": "https://back.nber.org/rss/newefg.xml", "region": "Global"},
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


def classify(title: str, summary: str, default_category: str = "Global Economy") -> str:
    text = f"{title} {summary}".lower()

    rules = [
        ("Financial Markets", (
            "stock market", "stock exchange", "psx", "kse-100", "shares", "equities",
            "bond yield", "capital market", "market rally", "market slump", "market trading",
            "gold price", "currency market", "forex market",
        )),
        ("Taxation & Fiscal Policy", (
            "fbr", "tax revenue", "taxation", "income tax", "sales tax", "federal budget",
            "fiscal policy", "government spending", "budget deficit", "tax target",
            "customs duty", "withholding tax",
        )),
        ("Banking & Finance", (
            "commercial bank", "banking sector", "bank deposits", "bank lending",
            "microfinance", "financial institution", "loan scheme", "credit facility",
            "islamic banking", "bank of pakistan",
        )),
        ("Monetary Policy", (
            "monetary policy", "interest rate", "policy rate", "central bank",
            "federal funds rate", "fomc", "quantitative easing", "money supply",
            "monetary policy committee",
        )),
        ("Inflation & Prices", (
            "inflation", "consumer price", "consumer prices", "cpi", "sensitive price",
            "price index", "cost of living", "food prices", "producer price",
        )),
        ("Energy & Commodities", (
            "petrol", "diesel", "oil price", "crude oil", "natural gas", "electricity tariff",
            "power sector", "circular debt", "lpg", "coal", "energy",
        )),
        ("Agriculture & Food", (
            "agriculture", "farmer", "farmers", "wheat", "cotton", "rice crop",
            "sugarcane", "livestock", "fertilizer", "food security", "crop",
        )),
        ("Technology & Startups", (
            "startup", "start-up", "technology exports", "it exports", "freelancer",
            "fintech", "digital payments", "venture capital", "software exports",
            "information technology",
        )),
        ("Trade & Exports", (
            "trade", "export", "exports", "import", "imports", "tariff",
            "customs", "trade agreement", "current account", "trade deficit",
            "textile exports", "port", "shipping",
        )),
        ("Business & Corporate", (
            "company", "companies", "corporate", "business", "industry", "industrial",
            "investment", "investor", "privatisation", "privatization", "merger",
            "acquisition", "profit", "revenue", "factory", "manufacturing",
            "real estate", "cement", "automobile",
        )),
    ]

    for category, keywords in rules:
        if any(keyword in text for keyword in keywords):
            return category

    if any(term in text for term in (
        "pakistan", "pakistani", "state bank of pakistan", "sbp", "rupee",
        "remittance", "islamabad", "karachi", "lahore", "peshawar", "quetta",
    )):
        return "Pakistan Economy"

    return default_category


PAKISTAN_ECONOMY_KEYWORDS = (
    "econom", "business", "market", "stock", "psx", "kse", "bank", "finance",
    "tax", "fbr", "budget", "revenue", "inflation", "price", "rupee", "currency",
    "dollar", "remittance", "export", "import", "trade", "industry", "industrial",
    "company", "corporate", "investment", "investor", "energy", "power", "petrol",
    "diesel", "oil", "gas", "electricity", "agriculture", "wheat", "cotton",
    "rice", "fertilizer", "startup", "technology", "it export", "port", "shipping",
    "gdp", "growth", "debt", "imf", "state bank", "sbp", "fiscal", "monetary",
    "employment", "jobs", "poverty", "development", "industry", "manufacturing",
)


def is_economics_relevant(title: str, summary: str, feed: dict) -> bool:
    if feed.get("business_feed"):
        return True
    text = f"{title} {summary}".lower()
    return any(keyword in text for keyword in PAKISTAN_ECONOMY_KEYWORDS)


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
        if not is_economics_relevant(title, summary, feed):
            continue
        results.append({
            "id": link,
            "title": title,
            "summary": summary,
            "link": link,
            "source": feed["name"],
            "publishedAt": published,
            "category": classify(title, summary, feed.get("default_category", "Global Economy")),
            "region": feed.get("region", "Global"),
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
                if not saved.get("region"):
                    saved["region"] = "Pakistan" if saved.get("category") == "Pakistan Economy" else "Global"
                # Normalize old category names into the expanded taxonomy.
                legacy_categories = {
                    "Inflation": "Inflation & Prices",
                    "Trade": "Trade & Exports",
                }
                saved["category"] = legacy_categories.get(saved.get("category"), saved.get("category", "Global Economy"))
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
