// node tools/heading-ids.mjs <folder with English pages> <out.json>: the id VitePress gives each heading of each page, in order.
import fs from 'node:fs'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'

const [dir, out] = process.argv.slice(2).map((p) => path.resolve(p))
const md = await createMarkdownRenderer(dir)
const ids = {}
for (const f of fs.readdirSync(dir, { recursive: true })) {
  if (!f.endsWith('.md') || /node_modules|\.vitepress/.test(f)) continue
  const text = fs.readFileSync(path.join(dir, f), 'utf8').replace(/^---\n[^]*?\n---\n/, '')
  const html = await md.renderAsync(text, { path: path.join(dir, f), relativePath: f, cleanUrls: true })
  ids[f.slice(0, -3)] = [...html.matchAll(/<h([1-6])[^>]*?\bid="([^"]*)"/g)].map((m) => m[2])
}
fs.writeFileSync(out, JSON.stringify(ids, null, 1))
console.log(Object.keys(ids).length, 'pages')
