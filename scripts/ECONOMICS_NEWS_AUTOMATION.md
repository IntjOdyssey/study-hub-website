# Economics News Feed Fix

This update addresses the stale headlines seen on the live Economics Updates page.

## What changed

- Replaced the old BIS endpoint with the official BIS media-release feed:
  `https://www.bis.org/doclist/all_pressrels.rss`
- Added the Bank of Japan's official English RSS feed:
  `https://www.boj.or.jp/en/rss/whatsnew.xml`
- Added NBER's economics working-paper feed:
  `https://back.nber.org/rss/newefg.xml`
- Removed the World Bank Blogs endpoint that was failing in the repository's
  latest run. It can be re-added when a current publisher-supported RSS URL is
  confirmed.
- Kept IMF, Federal Reserve and ECB sources.
- Added retry/backoff, HTML/error-page detection, empty-feed detection and
  per-source status/error reporting.
- Preserved existing articles from temporarily failed sources for up to 45 days.
- Writes the updated JSON to both `public/data` and an existing `dist/data`
  folder. The production build will copy `public/data` into the final `dist`.
- The page now displays the latest article publication date instead of making
  the fetch timestamp look like a new article date.

## Automatic deployment

GitHub Actions runs the feed fetch every 3 hours. A second workflow deploys the
updated site after the news workflow succeeds. This avoids relying on a
`GITHUB_TOKEN` commit to trigger a separate `push` workflow.

In GitHub repository Settings → Pages, set **Build and deployment → Source** to
**GitHub Actions**. The repository Actions settings must allow workflows and
the news workflow must have contents write permission (already declared in
the workflow file).

## Run and inspect

1. Push the project changes to the repository's default branch (`main`).
2. Open Actions → Update Economics News → Run workflow.
3. Inspect the `Fetch publisher RSS and Atom feeds` log for each source result.
4. When that workflow succeeds, **Deploy Study Hub after Economics News** runs.
5. Open the live `/study-hub-website/data/economics-news.json` URL and check
   `fetchedAt`, `latestArticleAt`, and `feedStatus.sources`.

The news workflow can complete successfully with partial feed availability.
Check the `feedStatus` array to see which publishers failed and why.

## Local tests

```bash
python -m unittest scripts.test_fetch_economics_news -v
```

The feed parser uses only Python's standard library; no paid API or external
news aggregation service is used.


## Pakistan coverage and expanded topics

Pakistan-focused publisher feeds are now included alongside international
institutional feeds:

- Dawn Business — `https://www.dawn.com/feeds/business`
- Dawn Pakistan — `https://www.dawn.com/feeds/pakistan/`
- Business Recorder — `https://www.brecorder.com/feeds/latest-news`
- Express Tribune Business — `https://tribune.com.pk/feed/business`
- Express Tribune Pakistan — `https://tribune.com.pk/feed/pakistan`

The Express Tribune RSS directory links its Business and Pakistan feeds.
Dawn Business and Business Recorder feeds are independently listed as active
RSS sources by feed directories. RSS availability can change; the workflow
records source-level success/failure on every run.

Broad Pakistan feeds are keyword-filtered so unrelated sports/entertainment
stories are not added. Dedicated business feeds are included as business
coverage. Each article now stores a `region` (`Pakistan` or `Global`) and one
topic category.

The expanded topic taxonomy is:

- Pakistan Economy
- Business & Corporate
- Financial Markets
- Banking & Finance
- Taxation & Fiscal Policy
- Trade & Exports
- Energy & Commodities
- Agriculture & Food
- Technology & Startups
- Inflation & Prices
- Monetary Policy
- Global Economy

The frontend has separate Region and Topic filters. Legacy `Inflation` and
`Trade` category labels are normalized for display, so existing articles remain
filterable after this update.

Government sources such as SBP, PBS, FBR and the Ministry of Finance should be
added only when a stable public RSS/Atom endpoint or documented machine-readable
feed is verified. Their official press-release pages remain useful reference
sources, but this release does not pretend an unverified page is an RSS feed.
