# AGENTS.md — lego

## What this is

A build player for LEGO set 21066 (owner, 2026-09-24): `npm start` plays the build one printed step at a time, with play, pause, step and scrub controls and a 3D view to examine, beside the booklet page that prints each step. It plays LEGO's official model packed with LDraw parts until the closed loop behind it works: reading a printed LEGO instruction booklet and building its set — counting every part, compiling each printed step into a build program, placing each piece, checking each step against the booklet's own picture, and playing the build back. That loop stays general, since other sets are deferred, not dropped. Stack: TypeScript, Three.js, React, Vitest, Playwright, Python.

Not a manual brick editor (the old one at `/editor.html` was deleted in milestone 2b; its reading pipeline stayed), BrickLink Studio clone, general mesh editor, complete official-parts catalog, or promise of physical stability, clutch or instructions, and not merged with `3d-maker` just because both render 3D.

Session start: read `docs/START.md` and this repo's rules in `docs/policies/local-rules.md`; read a design doc only when the task changes its system. Claim a feature, command, validator or harness exists only once live files and a run prove it. No status in this file: the measured position lives in `docs/design/building-system.md`.

<!-- FLEET-CANON:BEGIN sha=8b44e3e9b42d generated from ../fleet/FLEET.md by `npm run sync-canon` — do not edit inside this block; this repo's own rules go in docs/policies/local-rules.md -->
## Fleet constitution

Local rules cannot weaken `../fleet/FLEET.md`. [R13]

- Main agent owns delivery. Use subagents for independent work when they save main-thread tokens or improve speed or quality. Summarize bulky results. Keep small or tightly coupled tasks local. [R2, R3]
- `main` in primary checkout only. No side branches or linked worktrees. Check status first. Commit only your paths. Never revert or overwrite others' work. [R7]
- Push small coherent commits directly to `main`. Ask before force-pushing, history rewrites, deploying/publishing, major architecture/dependency/format/security changes, external actions or rule edits (propose in `../fleet/canon-candidates.md`). [R8, R14]
- Pass fast checks on intermediate commits. Pass full gates and inspect outgoing commits before push. Follow CI to completion. [R14, R15]
- Batch independent reads. Script routine work or lower effort. Back off after empty polls. At milestones trim stale context, keep evidence. [R5, R6]
- For substantial or high-risk changes, use independent review when available. Review the exact revision against the task's criteria; `../fleet/docs/skills/multi-cli-review.md` provides the review mechanics. [R10]
- Desktop only unless specified. Verify visuals headlessly at full resolution. Stop after 5 failed attempts per root cause. [R11, R16]
- Test or lint invariants and owner defects. Log owner defects in `docs/learning/defect-register.md`. Gitignore raw output. No binaries >512 KiB, files >1 MiB or `docs/devlog/`. Keep multi-session plans/reviews in `docs/work/`. [R9, R17, R23, R24]
- Node 24 baseline; plain words, one line per paragraph. Reviewers never hardcode CLI versions or model IDs; use the latest flagship model at highest thinking effort with fallback per `../fleet/docs/skills/multi-cli-review.md`. [R25, R28, R29]
<!-- FLEET-CANON:END -->

## Gates

Node 24 (`.nvmrc`), npm 11, Python 3 as `python`, Playwright Chromium; commands: `package.json`. Iterate on the smallest relevant check; `npm run verify` passes before implementation is done, and a unit-only pass never covers a change crossing persistence, broker, provider, browser, import/export or rendering boundaries. A dependency change also runs `npm run audit` and `audit:runtime`; a new HIGH or CRITICAL blocks.

## Invariants & boundaries

- The versioned `BrickDocument` part-and-connection graph is the truth: part transforms are authoritative, connection edges validated annotations; scenes, renders, LDraw, GLB, screenshots and provider responses are derived.
- Same canonical base bytes + normalized build-program bytes under the same compiler, schema, catalog, template, transform, connector, collision and validator snapshots give the same structural hash and validation report.
- Saved documents pin their truth snapshots; a schema or truth change ships a versioned migration and report, never a silent reinterpretation.
- Manual edits may leave a draft-invalid document; a compiled patch — all a printed step or template can become — is scope-valid, adds no blocking failure outside its scope, and keeps a globally valid base globally valid.
- A command refuses to create a state the domain forbids (a placement nothing holds up) and says what was wrong; the UI cannot reach that state.
- Model output (vision proposals, panel judgements, templates, repairs) is untrusted data: it cannot declare itself valid, author trusted scope or provenance, run code, waive a hard validator, admit a part or directly mutate the user document. It proposes; a deterministic check disposes, and no visual score outweighs a hard failure.
- A repair, replan or rejected placement creates an immutable child candidate; never overwrite a parent or erase counterevidence — backtracking needs the wrong branch to survive as evidence, not vanish as a gap.
- User documents change only by explicit manual command or previewed acceptance; nothing automatic accepts a patch, promotes knowledge, merges code, deploys, changes secrets or weakens its evaluator.
- A physical claim applies only to the exact document and catalog hash tested; a structural edit invalidates it.
- Domain, build-program, canonicalization, migration and validation code never depends on the DOM, React, Three.js scene objects, provider SDKs or persistence adapters; the Three.js scene is a disposable view, disposed deliberately and rebuilt after context loss.
- The released companion trust broker alone holds production signing, credential proxying, authoritative events and artifact sealing, and enforces a scope-bounded, one-use acceptance capability whose event it seals; only the user originates acceptance, consent or scope. It never loads or launches challenger code; production and test identities, keys, ledgers and namespaces stay apart; the independent evaluator accepts only expected-namespace seals; challengers get no arbitrary filesystem access or direct network egress, and only bounded schema-checked aggregates leave the evaluator.
- The browser stays a working offline build player; runtime model calls, recorded runs and patch acceptance go through the broker. One bad response, candidate, render or strategy cannot corrupt the document or crash the player.
- `lego` owns brick semantics, `3d-maker` genome-to-mesh semantics: share only generic experiment, lineage, artifact, comparison or evaluation interfaces both have proved they need, never add the game engine to brick-domain, browser, broker or evaluator packages, and change a sibling repo only when the task scopes it, never importing its invariants.
- Imports, archives, images, LDraw, JSON, HTML, provider output and loopback requests are hostile: bound bytes, depth, dimensions, expansion, recursion, operation and part counts, time, render memory, paths, origins and output schemas.
- Credentials, tokens, signing keys, private endpoints and session material stay out of source, bundles, run artifacts, prompts and logs; tests mock provider and network calls, and live calls need explicit authorization. User references and designs are local by default: sending, training, benchmark use, sharing and Git retention are separate consents.

## Conventions

Task-run evidence goes only to ignored `var/runs/`, `var/state/`, `output/` and Playwright's `test-results/`; `docs/START.md` says what goes where.
