import { readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const language = resolve(process.argv[2] || join(root, '../pollyaxis'))
const read = path => readFileSync(join(root, path), 'utf8')
const files = new Set(read('README.md').split('```text\n')[1].split('\n```')[0].split('\n'))
const pages = new Map()
for (const file of files) {
  assert(statSync(join(root, file)).isFile(), file)
  if (!file.endsWith('.html')) continue
  const html = read(file)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length, 'Duplicate id in ' + file)
  pages.set(file, {html, ids: new Set(ids)})
}
const download = pages.get('downloads.html').html
const pin = download.match(/pollyaxis\/archive\/([0-9a-f]{40})\.zip/)?.[1]
assert(pin && download.includes(pin.slice(0, 12)), 'Missing source revision')
assert(download.includes('0.32.4') && download.includes('0.32.1') && download.includes('build 42'))
const local = [], sources = new Set()
for (const [file, {html}] of pages) {
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (href.startsWith('data:image/')) continue
    const url = new URL(href, 'https://local.invalid/' + file)
    if (url.origin === 'https://local.invalid') {
      const path = decodeURIComponent(url.pathname.slice(1))
      assert(files.has(path), file + ' ' + href)
      if (url.hash) assert(pages.get(path)?.ids.has(decodeURIComponent(url.hash.slice(1))), file + ' ' + href)
      local.push(href)
      continue
    }
    assert.equal(url.origin, 'https://github.com', href)
    const m = url.pathname.match(/^\/CotaExplore\/pollyaxis\/(blob|tree|commit)\/([^/]+)\/?(.*)$/)
    if (!m) continue
    const [, type, ref, path] = m
    if (ref === 'main') assert(path === 'SECURITY.md', href)
    else assert.equal(ref, pin, href)
    if (type === 'commit') continue
    const target = resolve(language, decodeURIComponent(path))
    assert(!relative(language, target).startsWith('..'), href)
    assert(type === 'tree' ? statSync(target).isDirectory() : statSync(target).isFile(), href)
    sources.add(href)
  }
}
for (const name of ['partial.plyx', 'exchange.plyx']) {
  assert.deepEqual(readFileSync(join(root, name)), readFileSync(join(language, 'examples', name)))
}
for (const query of ['scan-rows.json', 'scan-four.json', 'scan-odd.json']) {
  assert(pages.get('index.html').html.includes(query) && statSync(join(language, 'examples', query)).isFile())
}
console.log({pin, files: files.size, pages: pages.size, localLinks: local.length, sourceTargets: sources.size})
