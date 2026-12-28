# Economics News Automation

Study Hub collects public publisher headlines directly from official RSS/Atom
feeds. It does not use a paid news API, RSS aggregation SaaS, or third-party
Python package.

## How it works

1. GitHub Actions runs `scripts/fetch_economics_news.py` every 3 hours.
2. The script fetches the configured publisher feeds using Python's standard
   library, parses RSS/Atom XML, normalizes links, categorizes headlines, and
   removes duplicate URLs.
3. The script merges recent previous headlines into the new snapshot so a
   temporary publisher outage does not erase that publisher's last articles.
4. The workflow commits `public/data/economics-news.json` when the file changes.
5. The workflow also syncs `dist/data/economics-news.json` when that generated
   file exists in the repository, covering deployments that publish the tracked
   `dist` folder. The existing Economics Updates page refreshes the JSON every
   5 minutes in the browser.

## Current publisher feeds

- International Monetary Fund
- Federal Reserve
- European Central Bank
- Bank for International Settlements
- World Bank Blogs

The State Bank of Pakistan's press-release page is currently a dynamic page and
is not treated as an RSS feed. It is intentionally not scraped with brittle
HTML selectors. Add it only if SBP provides a stable public RSS/Atom endpoint
or a documented machine-readable source.

## Schedule and manual run

- Scheduled: every 3 hours, at minute 23 UTC.
- Manual: GitHub repository → Actions → **Update Economics News** → **Run workflow**.
- The workflow needs GitHub Actions enabled and write permission to repository
  contents. It runs on the repository's default branch.

GitHub may delay scheduled runs during periods of high load. For public
repositories, GitHub can disable scheduled workflows after 60 days without
repository activity; check the Actions tab if updates stop.

## Local checks

Run the offline parser tests:

```bash
python -m unittest scripts.test_fetch_economics_news -v
```

Run the fetcher manually (requires internet access):

```bash
python scripts/fetch_economics_news.py
```

If every configured feed is unavailable, the script exits with an error and
leaves the previous public JSON untouched. If only some feeds fail, it updates
from the working feeds and retains recent previous articles from failed feeds.
