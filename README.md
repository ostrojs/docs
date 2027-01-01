# OstroJS Documentation

Source Markdown for the official OstroJS documentation published at **https://ostrojs.com/docs**.

| Branch | Purpose |
| :--- | :--- |
| `dev` | Default branch. Open pull requests from your fork against `dev`. Every PR gets a live Cloudflare preview URL. |
| `2.x` | Live docs for OstroJS 2.x. Merging `dev` → `2.x` automatically rebuilds and deploys **https://ostrojs.com**. |
| `1.x` | Frozen archive of OstroJS 1.x docs. |

## Layout

- `docs/documentation.md` — the sidebar (categories and pages).
- `docs/<slug>.md` — one file per documentation page. The file name is the URL slug (`docs/routing.md` → `/docs/2.x/routing`).
- `scripts/lint-docs.mjs` — the checks CI runs. Run `node scripts/lint-docs.mjs` locally before opening a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.
