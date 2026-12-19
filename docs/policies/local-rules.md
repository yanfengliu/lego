# Local rules

Repo rules read at session start with [`docs/START.md`](../START.md); they add to `AGENTS.md` canon without overriding it. Evidence and paths live in [local-rules-evidence.md](local-rules-evidence.md).

## The product

- **Set 21066 player only** (owner, 2026-09-24): play, pause, step and scrub the build beside each booklet page (`npm start`).
- **Keep pipeline general:** other sets are deferred, not dropped; keep reading, alignment and kernel general (new sets are manifest + data).
- **Out of scope:** catalog completeness; `/editor.html` was removed in milestone 2b while its reading pipeline stayed.

## The booklet and the reference

[Evidence](local-rules-evidence.md#the-booklet-and-the-reference).

- **Booklet is ordinary input** (owner, 2026-09-22): read any page and run full `npm run verify`; the blind first-50 protocol is retired.
- **Official model is private reference only:** keep `output/official-model/` ignored; `npm run booklet` scores against it and playback labels itself (`real-build-*.ts` is the sole legacy exception).
- **Product code never reads official model:** `packages/*/src` and `apps/*/src` cannot import `tools/booklet` or name `output/official-model` (`eslint.config.js`); player reads only labelled `/player-data/` output.
- **Log selection attempts:** record every reference-scored selection run under `output/` and report attempt count N with any score.
- **Generalization requires held-out steps:** claim generalization only from untuned later steps or another booklet.
- **No answer leakage in prompts:** model questions never carry element IDs, part names or official-model facts.
- **Pinned rasterizer:** rasterize booklet pages with lockfile-pinned `pdfjs-dist` (Poppler retired).
- **Lookahead and backtracking:** check panel N+1 (or first later panel showing disputed geometry, else `not-observable`) before accepting step N; backtrack on disagreement, retain rejected branches and report reversals/depth.
- **Panel diffs are a ~1-stud prior:** report winner distance from truth (never rank), carry registration quality and fall back when poor.

## Looking

[Evidence](local-rules-evidence.md#looking).

- **Inspect source and matched renders:** open source images first, treat scores as lossy, and bind changed geometry to matched 8-view (+ cutaway) inspection with separate `same`/`different`/`not-observable` verdicts.
- **Native-resolution composites only:** inspection sheets keep raw packet PNG pixels unresampled and name raw files; keep invalid sidecars as counterevidence and recapture.
- **Verify through served UI:** drive real controls and capture canonical isometric and orthographic views.
- **Confirm served catalog version:** when serving `apps/web` (`npx vite --port <free port>`), confirm catalog version matches the reference build.
- **Label ground truth at multiple zooms:** verify edge truth at multiple scales before committing (`booklet-edges.json`).
- **Separate interactive and capture cameras:** `createCanonicalViewPacket` framing differs from interactive viewports (`rendering.test.ts`).

## Models and subagents

[Evidence](local-rules-evidence.md#models-and-subagents).

- **Booklet-crop egress only:** product/harness model calls send only cropped callout thumbnails and step panels (never whole booklets, repo files, credentials or other references); keep responses ignored locally.
- **Ask closed visual questions:** use side-by-side same/different/unsure comparisons at one height with answer withheld, escalating contact sheets to single pairs, never open pick-one-of-N prompts.
- **Separate thumbnails from assemblies:** treat inventory thumbnails and assembly crops separately, pairing text-layer element IDs (`parts-inventory.ts`) against Brickset set 21066.

## Review, devlog and docs

- **Repo review scope:** add the doc-accuracy addendum to review prompts; independently review measurement claims; add security/multi-model review for broker, evaluator, provider, consent, signing, persistence, scoped-patch, migration, recursive-loop and data-loss changes, plus a threat model (`security-threat-model`, `security-best-practices`) on trust boundaries.

## Parts, sources and licences

[Evidence](local-rules-evidence.md#parts-sources-and-licences).

- **Private reconstruction authorized:** user and public construction sources are authorized for private noncommercial reconstruction/evaluation; keep payloads local, preserve hashes, never claim ownership or broaden to redistribution/training.
- **BOM and LDraw provenance:** record every source (code, geometry, connectors, collision, weights, models, examples) in `docs/dependency-data-bom.md` with licence, attribution, rights and file-level LDraw provenance.
- **Bundle real LDraw geometry:** ship CC BY 4.0 LDraw meshes with per-file authorship/licences in BOM and notices; never substitute approximations altering panel measurement.
- **CC BY-SA derived truth:** sources like LDCad Shadow Library may supply derived catalog truth with attribution in `docs/bundled-geometry-notices.md` and ShareAlike in BOM, committing no source files or training claims.
- **Add missing parts, never substitute:** add real parts (family, LDraw ID, connectors, collisions, provenance, previewed palette entry) and bump `BUILTIN_CATALOG_VERSION` + `MIGRATABLE_CATALOG_VERSIONS`.
- **Truth-version bump timing:** advance catalog, collision and validator truth versions on first production part admission, keeping prior versions as migration snapshots.
- **Explicit source-to-catalog frame:** declare off-centre source frames on the part, never via seat planes or call-site offsets.
- **Look up LDraw geometry first:** run `scripts/ldraw-part-facts.mjs` before authoring from memory; separate underside tubes from top studs and never treat non-404 rate limits as missing parts.
- **Disambiguate moved truth hashes:** after a catalog version bump, restore moved truth digests and re-hash `structuralDocumentValue` to prove no placement/connection moved.

## Probes and measurement

[Evidence](local-rules-evidence.md#probes-and-measurement).

- **Build measurable intermediates first:** self-check booklets and score rebuilds per step with `compareBuilds`; record numbers in `output/` and attach a moved number to progress claims.
- **Gate ignored-evidence tests explicitly:** gate tests reading ignored evidence on `LEGO_RUN_EVIDENCE=1` (`run-evidence-gate`), never file existence, failing by name when opted-in inputs are missing.
- **Isolate scoring tests:** run `*.score.test.ts` under `npm run test:score`, outside `npm test`.
- **Quote judged-callout accuracy only:** report part-identification accuracy only from the judged-callout line of `scripts/identify-booklet.mjs`.
- **Resolve probe paths dynamically:** locate `node_modules` via `require.resolve` and `recipes/` by walking up (`servableRoots()`), never via hardcoded repo paths.
- **Never smooth periodic cost curves:** keep sharp cancellation extrema unsmoothed in stud-pitch estimators.
