// Docs linter: frontmatter, sidebar links, internal links, raw HTML, balanced fences.
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const root = fs.existsSync(path.join(repoRoot, 'docs', 'documentation.md')) ? path.join(repoRoot, 'docs') : repoRoot;
const SKIP = new Set(['README.md', 'CONTRIBUTING.md', 'documentation.md']);
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.md') && !SKIP.has(f));
const slugs = new Set(pages.map((f) => f.replace(/\.md$/, '')));
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

// strip fenced blocks and inline code so we only inspect prose
const prose = (text) => text.replace(/^(```|````)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '');

for (const file of pages) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { fail(file, 'missing frontmatter'); continue; }
  const meta = Object.fromEntries(fm[1].split('\n').map((l) => l.split(/:\s(.+)/).slice(0, 2)));
  for (const key of ['title', 'slug', 'category', 'description']) if (!meta[key]) fail(file, `frontmatter "${key}" is required`);
  if (meta.slug && JSON.parse(meta.slug) !== file.replace(/\.md$/, '')) fail(file, 'slug must match the file name');

  const fences = (text.match(/^```/gm) || []).length;
  if (fences % 2) fail(file, 'unbalanced ``` code fence');
  const groupOpen = (text.match(/^::: code-group/gm) || []).length;
  const groupClose = (text.match(/^:::$/gm) || []).length;
  if (groupOpen !== groupClose) fail(file, 'unbalanced ::: code-group');

  const body = prose(text);
  if (/<\/?(script|iframe|style|object|embed)\b/i.test(body)) fail(file, 'script/iframe/style/object/embed tags are not allowed');
  if (/<[a-z][a-z0-9]*(\s[^>]*)?>/i.test(body.replace(/<https?:[^>]+>/g, ''))) fail(file, 'raw HTML is not allowed, use Markdown');
  if (/\]\(\s*javascript:/i.test(body)) fail(file, 'javascript: links are not allowed');
  for (const m of text.matchAll(/\]\(\/docs\/\{\{version\}\}\/([a-z0-9-]+)(?:#[^)]*)?\)/g)) {
    if (!slugs.has(m[1])) fail(file, `broken internal link to "${m[1]}"`);
  }
}

const navPath = path.join(root, 'documentation.md');
const nav = fs.existsSync(navPath) ? fs.readFileSync(navPath, 'utf8') : '';
if (!nav) fail('documentation.md', 'missing');
const linked = new Set();
for (const m of nav.matchAll(/\]\(\/docs\/\{\{version\}\}\/([a-z0-9-]+)\)/g)) {
  linked.add(m[1]);
  if (!slugs.has(m[1])) fail('documentation.md', `links to missing page "${m[1]}"`);
}
for (const s of slugs) if (!linked.has(s)) fail('documentation.md', `page "${s}" is not listed in the sidebar`);

if (errors.length) {
  console.error(`Docs lint failed (${errors.length}):\n` + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`Docs lint passed: ${pages.length} pages.`);
