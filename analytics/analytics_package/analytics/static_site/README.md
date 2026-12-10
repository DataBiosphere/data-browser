# Static Analytics Site Generator

Generates static HTML dashboards from GA4 data for data-browser apps. Each app (e.g. AnVIL Explorer, AnVIL Catalog, HCA Data Explorer, LungMAP) has its own `generate_static_site.py` script that calls the shared `generate_site()` function with app-specific configuration.

See the [repository's main analytics readme](../../../readme.md) for details on the generator implementations for the actual apps.

## Architecture

### Shared package (`analytics/analytics_package/analytics/static_site/`)

| File | Purpose |
|------|---------|
| `generator.py` | Orchestrates fetch, title resolution, page rendering, and data export |
| `fetch.py` | Fetches GA4 data: traffic, pageviews, outbound links, filter selections, sessions, engagement rate, custom events, file downloads, and access requests |
| `export.py` | Exports DataFrames and dicts to JSON files in `<output folder>/data/` |
| `resolve.py` | Resolves entity UUIDs to titles via catalog APIs (AnVIL, HCA/LungMAP Azul) |
| `template/index.html` | Config-driven HTML template with Chart.js charts and data tables |
| `template/analytics.css` | Copy of `static/analytics.css` from `@databiosphere/findable-ui` v64.0.0 (re-copy from `node_modules` on upgrade, and re-sync `index.html` with its usage notes); copied next to each site's `index.html` |
| `template/analytics.js` | Copy of `static/analytics.js` from `@databiosphere/findable-ui` v64.0.0, which runs the tooltips and toggletips (re-copy with `analytics.css`); copied next to each site's `index.html` |

### Per-app scripts

Located in subfolders of the repository's `analytics` directory.

### Configuration

Each script passes a `config` dict and additional `generate_site()` parameters:

**Config dict** (controls branding and dashboard features):
- `site_title` — page heading, browser title and logo alt text
- `logo_url`, `logo_link`, `favicon_url` — header branding
- `logo_width`, `logo_height` — optional logo size in px, as shown in the app's header. Written into the `<img>` and `--fui-header-logo-height` at build time, so the header keeps its space while the logo loads
- `extra_css` — optional CSS added to the page's `<head>`, e.g. a larger logo from a breakpoint up: `@media (min-width: 1280px) { :root { --fui-header-logo-height: 44px; } }`
- `primary_color`, `primary_color_dark` — theme colors
- `entity_label`, `entity_path` — entity type label ("Dataset" or "Project") and URL path prefix
- `summary_stats` — top-level stat cards aggregating multiple events
- `event_counts` — key metric count cards with labels (supports `\n` for line breaks)
- `file_downloads_position` — position of the file downloads card within detail tables

**`generate_site()` parameters** (passed alongside config):
- `custom_events` — list of GA4 events to track, with optional `detail_table`, `page_path_regex`, and `key` for disambiguation
- `access_request_urls` — URL patterns for tracking outbound access requests (AnVIL only)
- `title_resolver` — callback to enrich detail records with entity titles
- `historic_data_path` — path to pre-GA4 data (optional)
- `filter_selections`, `file_downloads`, `file_download_events` — default `True`. Set one to `False` when the property doesn't collect that event (`filter_selected`, `file_downloaded`, GA4's `file_download`), which would otherwise show as 0 or an empty table, or lacks the custom dimensions its query uses, which makes the query fail; the query is skipped and the page leaves the section out

Any failed GA4 query stops the run with GA4's error and a note naming the section being fetched.

### Title resolution

For apps with dataset/project detail tables, a `title_resolver` callback enriches records with human-readable names by querying the app's catalog API. This happens in-memory before data is written to disk.

### Output structure

```
<output folder>/
├── index.html          # Dashboard (rendered from template)
├── analytics.css       # Stylesheet (copied from template)
├── analytics.js        # Tooltip and toggletip scripts (copied from template)
└── data/
    ├── config.json
    ├── meta.json
    ├── monthly_traffic.json
    ├── pageviews.json                # top 100 rows
    ├── outbound_links.json           # top 100 rows
    ├── filter_selected.json          # top 100 rows
    ├── file_downloads.json
    ├── custom_events.json
    ├── access_requests.json          # AnVIL only
    └── event_*_detail.json           # Per-event detail tables
```
