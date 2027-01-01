# OstroJS Documentation

Source Markdown for the official OstroJS documentation published at **https://ostrojs.com/docs**.

| Branch | Purpose |
| :--- | :--- |
| `dev` | Default branch. Open pull requests from your fork against `dev`. |
| `2.x` | Live docs for OstroJS 2.x. Updated only by maintainers merging `dev`. |
| `1.x` | Frozen archive of OstroJS 1.x docs. |

## Layout

- `documentation.md` — the sidebar (categories and pages).
- `<slug>.md` — one file per documentation page. The file name is the URL slug (`routing.md` → `/docs/2.x/routing`).
- `scripts/lint-docs.mjs` — the checks CI runs. Run `node scripts/lint-docs.mjs` locally before opening a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.
