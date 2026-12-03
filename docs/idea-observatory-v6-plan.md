# Idea Observatory — V6.0 implementation plan

## Product contract
- Intake: manual imports and AI-assisted discovery.
- Every item is a candidate, not an established fact.
- Only the user can accept an item after discussion and recording a current position.
- Preserve source, URL, timestamp/page, original excerpt, and distinguish source claims from analysis.
- Local-first, versioned localStorage, exportable JSON.
- Additive module; do not migrate legacy course progress.

## Delivery
- V6.0.1 (this slice): manual import, eight Wolfram Talk pilot cards, argument/questions/counterargument, discussion notes, explicit accept/archive, JSON export.
- V6.0.2 (this PR): AI-assisted decomposition using the V5.1 configured OpenAI-compatible endpoint. Draft fields: claim, argument, assumptions, evidence needs, objections, questions, scope limits, tags. Original excerpt remains immutable; draft is marked unreviewed and is not auto-promoted.
- V6.0.3 (merged): configurable RSS sources and weekly GitHub Actions discovery. Metadata-only mode works without AI secrets; candidate snapshots are public, while user review notes remain local.
- V6.0.4 (merged): compare AI-decomposed candidates with the existing personal viewpoint graph; propose graph links, bounded novelty categories, and counter-position search leads. Each graph edge requires explicit user confirmation.
- V6.1 (merged): append-only position history for accepted ideas, including the revised position, reason for change, optional evidence/source reference, and confidence. Export preserves the complete timeline.
- V6.2 (merged): explicit, user-reviewed links from accepted ideas into the existing personal viewpoint graph. User chooses the target, relation, and rationale; duplicate and stale targets are rejected. Links are recorded in both stores and included in export.
- V6.3 (merged): read-only Knowledge Explorer across existing personal viewpoint nodes and accepted ideas, with search/type filters, recorded relation genealogy, rationale/review state, source links, and available position history. It does not infer or mutate relationships.
- V6.4 (merged): Socratic Research Studio. Users start from a question and initial position, optionally generate editable AI drafts for clarifying questions, assumptions, steelman objection, thought experiment, and tests. Sessions are locally stored/exported. Explicit capture sends a draft to the inbox only; no automatic acceptance or graph mutation.
- V6.5 (this PR): Argument Mapper inside the Socratic Studio. Breaks user-authored position/response into premises, inference steps, conclusion, hidden assumptions, counterexamples, and weak points. Explicit versus inferred claims are labeled with a basis; results remain editable and are captured only through the existing user-reviewed inbox flow.

## Acceptance criteria
- Import never promotes an idea.
- Acceptance requires both understanding and current-position notes.
- Accepted and archived items remain searchable/exportable.
- Source metadata is preserved.
- Existing learning state and legacy features remain unchanged.
