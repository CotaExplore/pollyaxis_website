import { readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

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
    // The handbook supplement postdates the fixed source download.
    if (ref === '6408f5ec24cf6e75a105c1231f76e11152e49ba5') {
      assert(type === 'blob' && ['LICENSE.md', 'examples/README.md'].includes(path), href)
      continue
    }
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
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
function checksums(name) {
  assert(files.has(name) && download.includes('download href="' + name + '"'), name)
  const entries = new Map()
  for (const line of read(name).trimEnd().split(/\r?\n/)) {
    const row = /^([0-9a-f]{64})  (.+)$/.exec(line)
    assert(row && !entries.has(row[2]), 'Invalid or duplicate entry in ' + name)
    const path = row[2]
    assert(!relative(language, resolve(language, path)).startsWith('..') && !/^[A-Za-z]:|^[/\\]/.test(path), path)
    entries.set(path, row[1])
  }
  return entries
}
const sums = checksums('SHA256SUMS')
const archive = sums.get('pollyaxis-' + pin + '.zip')
assert.equal(sums.size, 3)
assert(archive && download.includes('<code>' + archive + '</code>'), 'Source ZIP checksum')
for (const name of ['partial.plyx', 'exchange.plyx']) {
  assert.equal(digest(readFileSync(join(root, name))), sums.get(name), name)
}
const extracted = checksums('source-files.sha256')
assert(extracted.size && download.includes('all ' + extracted.size + ' extracted files'), 'Source file count')
for (const [name, sum] of extracted) {
  assert.equal(digest(readFileSync(join(language, name))), sum, name)
}
for (const name of ['Apache-2.0.txt', 'CC-BY-4.0.txt', 'MIT-0.txt']) {
  assert.equal(digest(readFileSync(join(root, 'LICENSES', name))), extracted.get('LICENSES/' + name), name)
}
if (process.argv[3]) {
  const zip = readFileSync(process.argv[3])
  assert.equal(digest(zip), archive, 'Source ZIP bytes')
  assert(download.includes(zip.length.toLocaleString('en-GB') + ' bytes'), 'Source ZIP size')
}
console.log({sourceFiles: extracted.size, archiveChecked: Boolean(process.argv[3])})
console.log({pin, files: files.size, pages: pages.size, localLinks: local.length, sourceTargets: sources.size})
