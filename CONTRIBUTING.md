# Contributing to the OstroJS docs

Thanks for helping improve the docs. Fixing a typo, clarifying a paragraph and adding a missing example are all welcome.

## Rules

1. Fork this repository and open your pull request against **`dev`**. Never target `2.x` or `1.x`.
2. Edit the Markdown file for the page you are changing. Do not add HTML; it is rejected by CI.
3. Run `node scripts/lint-docs.mjs` before pushing. CI runs the same check (`Docs Lint`).
4. Keep one topic per pull request and explain what changed and why.
5. `1.x` is frozen. Only fix clear errors there, and target `dev` with a note.

## Page format

Each page starts with frontmatter:

```yaml
---
title: "Routing"
slug: "routing"
category: "The Basics"
position: 0
description: "One-sentence summary shown in search results."
---
```

- `slug` must match the file name.
- Use `##` for sections and `###` for sub-sections. The page title is the `#` heading and is generated for you.
- Link to other pages with `/docs/{{version}}/<slug>` so links work in every version.
- Show TypeScript and JavaScript side by side with a code group (TypeScript first):

````markdown
::: code-group
```ts [TS]
const answer: number = 42;
```
```js [JS]
const answer = 42;
```
:::
````

## Adding a page

1. Create `docs/<slug>.md` with the frontmatter above.
2. Add a link to it in `docs/documentation.md` under the right category.

## Security

Report security issues privately, see https://github.com/ostrojs/.github/blob/main/SECURITY.md.
