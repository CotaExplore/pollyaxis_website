# Pollyaxis website

Open [the homepage](index.html) locally or serve the static files together. The site needs no build step, application backend, account or database. The home page displays recorded outcomes. To run the examples, use the matching [source and standalone laboratory](https://github.com/CotaExplore/pollyaxis/tree/ebd21230f47c090d84e02151e4b31678c89fa8ca).

The [additional handbook examples](https://github.com/CotaExplore/pollyaxis/blob/6408f5ec24cf6e75a105c1231f76e11152e49ba5/examples/README.md) and [extended MIT-0 grant](https://github.com/CotaExplore/pollyaxis/blob/6408f5ec24cf6e75a105c1231f76e11152e49ba5/LICENSE.md) accompany the web edition. The Downloads page retains the original verified archive. Use the linked examples revision for the additional files.

## Guide to the pages

- [Homepage and examples](index.html) · ticket assignments, declaration order, image reconstruction and observing plans.
- [Downloads](downloads.html) · a commit-specific source ZIP, [download checksums](SHA256SUMS), [extracted file checksums](source-files.sha256), version checks and [local laboratory instructions](downloads.html#laboratory). No binary installers are distributed.
- [Handbook Draft 16](handbook.html) · the web edition. Use [commands for this checkout](downloads.html#book) when the book describes packaged or companion materials.
- [Language reference](reference/index.html) · grammar, [full technical specification](https://github.com/CotaExplore/pollyaxis/blob/ebd21230f47c090d84e02151e4b31678c89fa8ca/specification/technical-specification.md) and [research](reference/index.html#research).
- [Help and credits](project.html) · support, security, privacy, attribution and [licences](LICENSE.md). For sensitive reports, see [SECURITY.md](SECURITY.md).

## Test a source change

Use Node.js 24.24.0. From the matching language checkout run

```sh
node tools/verify.mjs
node examples/collective/night.ts
node examples/collective/rota-demo.ts
```

The first command checks the grammar, version, starter programmes, both tickets and all three image queries. The last two assess proposals under the conditions supplied by the examples. Open each ticket file in Order and compare its result with the homepage. Changing the calibration minimum from two to three should leave the original plan in force. There is no automatic transfer of visitors’ code.

From the website checkout run the following with the matching language checkout alongside it.

```sh
node tools/check-site.mjs ../pollyaxis
```

This checks local paths, fragments, the pinned revision, GitHub file targets, both ticket downloads and the contents of the extracted source against the file list. It does not contact third-party sites. When updating the snapshot, change all pinned URLs together, run the matching examples and check the visible version, download and reporting instructions. Keep the earlier commit with its own documentation. Check the illustrations and handbook search with a keyboard and on narrow and wide screens.

## Check a new snapshot

Download the exact ZIP linked on the downloads page. Check its revision, full path list and every file against the corresponding Git tree, including hidden files, licence texts and notices. Compare a clean extraction without untracked files. The site checker verifies the listed files only. For example, run the following from this directory, substituting the path of the downloaded ZIP.

```sh
node tools/check-site.mjs ../pollyaxis /path/to/source.zip
```

The last argument also checks the ZIP itself. Without it the checker can compare the displayed digest and the list, but cannot inspect the download. Keep the commit, observed byte count, date, SHA-256 and both lists together. [GitHub may change the compression](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) without changing the files. Investigate a mismatch before updating the published values. The lists do not provide a publisher signature.

## Static files

Serve only the following files at their existing relative paths. Use UTF-8 for text, CSS as text/css and the .plyx examples as plain text. Serve `SHA256SUMS` and `source-files.sha256` as `application/octet-stream` so that browsers keep their filenames. Preserve filenames when downloading. Return a missing-file response for unknown paths.

```text
index.html
site.css
sphere.png
exchange.plyx
partial.plyx
handbook.html
reference/index.html
downloads.html
project.html
SHA256SUMS
source-files.sha256
```

The technical specification and laboratory source are in the language repository. Keep the standalone service on loopback. Do not forward web traffic to it.

Pollyaxis by CotaExplore.
