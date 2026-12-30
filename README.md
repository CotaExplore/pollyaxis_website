# Pollyaxis website

Open [index.html](index.html) locally. The site for pollyaxis.space has no build step. It includes [the web edition of Handbook Draft 16](handbook.html), a [language guide](reference/index.html) and illustrated examples from Pollyaxis 0.32.4. All navigation within the site uses relative paths.

The interactive examples display recorded results. They do not send code to a server. To run the calculations yourself, use the [Pollyaxis source checkout](https://github.com/CotaExplore/pollyaxis) with Node.js 24.24.0. From its root, run

```sh
node tools/verify.mjs
node examples/collective/night.ts
```

The first command checks both tickets and all three image queries. The second compares observing plans. The test drivers supply the example conditions and the engine assesses each proposed change.

The web edition adds source instructions to the handbook. It omits historical records and internal citations from the reference search. The language guide links to the handbook chapters and the exact grammar used by the engine. It is separate from the full technical specification.

Pollyaxis by CotaExplore.
