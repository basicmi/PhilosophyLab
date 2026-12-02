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
- V6.0.2: AI-assisted decomposition using the user's configured endpoint; output remains a draft checked against source excerpts.
- V6.0.3: configurable feeds and scheduled GitHub Actions discovery. Metadata-only mode works without AI secrets; never commit keys or private notes.
- V6.0.4: connect accepted candidates to Socratic tutor, debate studio, and viewpoint journal; preserve position history.
- V6.1: explicit concept/idea/source relationships and human-reviewed links into the formal knowledge base.

## Acceptance criteria
- Import never promotes an idea.
- Acceptance requires both understanding and current-position notes.
- Accepted and archived items remain searchable/exportable.
- Source metadata is preserved.
- Existing learning state and legacy features remain unchanged.
