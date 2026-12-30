# Pollyaxis website

Open [the homepage](index.html) locally or serve the static files together. The site needs no build step, application backend, account or database. The home page displays recorded outcomes. To run the examples, use the matching [source and standalone laboratory](https://github.com/CotaExplore/pollyaxis/tree/fd725de5593741aeec9ac6c255aa3bca81775f35).

## Guide to the pages

- [Homepage and examples](index.html) · ticket assignments, declaration order, image reconstruction and observing plans.
- [Downloads](downloads.html) · a commit-specific source ZIP, version checks and [local laboratory instructions](downloads.html#laboratory). No binary installers are distributed.
- [Handbook Draft 16](handbook.html) · the web edition. Use [commands for this checkout](downloads.html#book) when the book describes packaged or companion materials.
- [Language reference](reference/index.html) · grammar, [full technical specification](https://github.com/CotaExplore/pollyaxis/blob/fd725de5593741aeec9ac6c255aa3bca81775f35/specification/technical-specification.md) and [research](reference/index.html#research).
- [Help and credits](project.html) · support, security, privacy, attribution and [licence status](project.html#licence). For sensitive reports, see [SECURITY.md](SECURITY.md).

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

This checks local paths, fragments, release links, GitHub file targets and the example pair. It does not contact third-party sites. When updating the snapshot, change all pinned URLs together, run the matching examples and check the visible version, download and reporting instructions. Keep the earlier commit with its own documentation. Check the illustrations and handbook search with a keyboard and on narrow and wide screens.

## Static files

Serve only the following files at their existing relative paths. Use UTF-8 for text, CSS as text/css and the .plyx examples as plain text. Preserve filenames when downloading. Return a missing-file response for unknown paths.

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
```

The technical specification and laboratory source are in the language repository. Keep the standalone service on loopback. Do not forward web traffic to it.

Pollyaxis by CotaExplore.
