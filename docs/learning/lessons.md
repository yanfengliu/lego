# Lessons

The one-line form of every lesson this repo has paid for and not yet turned into a gate. It is a queue, not a destination.

Each rule links into [lessons-evidence.md](lessons-evidence.md), which holds the war story and the anchor. Open that only when a rule is in doubt, or the work is in that area — it is not session-start reading.

A new lesson is an entry there plus one line here, and the line **names the gate it is waiting for**: a test, a lint rule, a schema check, a fixed command. An entry that can name no gate is not a lesson — knowledge with no mechanical trigger is proposed for the fleet constitution in `../fleet/canon-candidates.md`, or goes into [../policies/local-rules.md](../policies/local-rules.md) when it binds only here and the owner asks for it, and the rest is folklore and is dropped. Run `npm run lessons:check` to keep the two halves in step: a rule always has an entry, and an entry always has a rule.

Both halves are deleted in the commit that lands the gate, and deleting them means proving the gate first. [gate-proofs.md](gate-proofs.md) records, for every lesson that left this file that way, the product-code edit that reintroduces the defect and the line the gate printed when it caught it. A gate nobody has watched fail is a claim, not a gate, and nothing leaves on one.

## Rules

- A hand-assembled parts array is not a document: stacking without connection edges validates as a collision. **Waiting on:** gate unit test in `packages/brick-kernel` building four on-lattice placements by hand-spreading `parts` vs `createPlacePartTransaction` + `applyBuildOperations` and asserting 12 blocking issues vs 0. ([evidence](lessons-evidence.md#a-hand-assembled-parts-array-is-not-a-document))
- A document's parts are not in insertion order; key a part by the id its command returned, never by array position. **Waiting on:** gate unit test in `packages/brick-kernel` asserting `applyBuildOperations` part order does not track insertion and `createPlacePartTransaction`'s returned `partId` identifies the placed part. ([evidence](lessons-evidence.md#a-documents-parts-are-not-in-insertion-order))
- Matching a gallery one item at a time discards what makes it a gallery: choose once, globally, so taking an entry costs the others. **Waiting on:** gate unit test file for `scripts/part-assignment.mjs` driving one synthetic gallery through nearest-match vs one-to-one assignment and asserting over-claims fall. ([evidence](lessons-evidence.md#matching-a-gallery-one-item-at-a-time-discards-the-constraint-that-makes-it-a-gallery))
- Elements differing only in colour are one shape twice, so a colour distance softened to the nearest shared tone merges them. **Waiting on:** gate unit test file for `colourDistance` and `detail` grid in `scripts/part-thumbnail-image.mjs` separating black vs white tiles by mean ink and light face. ([evidence](lessons-evidence.md#elements-differing-only-in-colour-are-one-shape-twice))
