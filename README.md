# Philosophy Lab

Philosophy Lab is a static, browser-based philosophy learning and research workspace.

## V5.6 guided learning and workspace foundation
The V5.5 workspace shell reorganizes existing course and research tools into six workspaces. V5.6 adds a guided learning path across seven modules and 28 foundational lessons.

## V6.0 Idea Observatory
Idea Observatory adds a human-gated idea intake workflow:
1. Manually import a Talk, paper, book, article, or personal idea with source metadata and original excerpts.
2. Review an inbox of candidate ideas. The Wolfram computational-universe Talk is included as an eight-card pilot.
3. Inspect the claim, reconstructed argument, questions, and preliminary counterargument.
4. Record your own understanding and current position.
5. Explicitly accept an idea into the confirmed Idea Archive, or archive it without acceptance.

Acceptance requires both a discussion note and a current-position note. This archive is separate from the existing course/concept database; later work will support reviewed links into the formal knowledge base.

### V6.0.2 AI-assisted decomposition
For inbox items with source excerpts, the user can request an AI-generated draft containing the core claim, argument steps, hidden assumptions, evidence needs, objections, open questions, scope limits, and tags. It reuses the OpenAI-compatible endpoint configured in V5.1. The API key remains in page memory and is not persisted. The original excerpt is retained; AI analysis is stored separately, marked unreviewed, and never auto-promoted.

### Proactive discovery roadmap
AI proactive discovery is not yet connected. A static GitHub Pages site cannot run scheduled background discovery by itself; a later iteration will add scheduled GitHub Actions collection. Discovered items will remain in the inbox until human review.

## Data and privacy
- Learning progress and ideas are stored in the current browser's local storage.
- Use the JSON export for Idea Observatory backups.
- Data does not automatically synchronize between devices.
- Never commit API keys, passwords, personal research notes, or exported backups.
