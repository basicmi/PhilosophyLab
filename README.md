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

### V6.0.3 scheduled discovery
A GitHub Actions workflow runs weekly (Tuesday 08:17 UTC) and can also be started manually. It reads configurable RSS sources in `config/idea-discovery-sources.json`, currently covering arXiv AI, computation and language, computers and society, logic, history/philosophy of physics, and quantum physics. The collector stores public bibliographic metadata and a short feed-provided summary in `data/discovery-candidates.json`; it does not call an AI model or need an API key. The workflow deploys the refreshed snapshot to GitHub Pages. In Idea Observatory, use **检查新候选** and then **导入全部未读候选** to copy metadata into this browser's local inbox. Imported candidates can then be analyzed with V6.0.2. Feed failures are reported individually; if every feed fails, the collector refuses to overwrite the last successful snapshot.

Discovery is metadata-first, not an endorsement or truth-ranking system. The source link must be opened and reviewed before accepting an idea. The public candidate snapshot contains no personal notes, API keys, or local review state.

## Data and privacy
- Learning progress and ideas are stored in the current browser's local storage.
- Use the JSON export for Idea Observatory backups.
- Data does not automatically synchronize between devices.
- Never commit API keys, passwords, personal research notes, or exported backups.


### V6.0.4 AI knowledge bridge
AI decomposition can now compare a candidate with the user's existing personal viewpoint graph (`viewpoints29` in the local course state). It proposes a cautious novelty category relative only to that supplied graph, candidate links to exact existing node IDs, and counter-position/search-query suggestions. These are model-generated hypotheses, not verified literature findings or global novelty claims. No graph mutation occurs automatically: the user must click **确认并写入观点图谱** for each proposed relation. A confirmed link creates/reuses a candidate node and adds a user-approved edge to the existing node. The graph's established relation vocabulary is reused. Counter-position entries are research leads only; no source or citation is fabricated.


### V6.1 personal position evolution journal
Once an idea is explicitly accepted, the archive records an initial position snapshot. In the accepted-ideas view, the user can append a new version with the revised position, reason for the change, optional evidence/source reference, and confidence. Earlier snapshots remain intact; the current position is updated to the latest version. This is a user-authored history, not an AI-generated judgement. Export includes the full history.


### V6.2 reviewed knowledge links
Accepted Idea Observatory entries can now be connected to existing personal viewpoint graph nodes. The user selects the target node, relationship type (support, challenge, dependency, evidence, qualification, revision, or related), and a rationale. The app requires an explicit confirmation and a non-empty rationale, validates the target still exists, prevents duplicate edges, and records the reviewed relationship in both the course graph and the accepted idea's local record. No AI-generated relation is auto-accepted. The connection panel is available in the accepted-ideas view; links and their rationale are included in the JSON export.


### V6.3 Philosophical Knowledge Explorer
The Idea Observatory now includes a Knowledge Explorer entry point. It reads the local personal viewpoint graph (`philosophy-course-v1.viewpoints29`) and confirmed Idea Observatory records, with search and type filters. Selecting a node displays recorded incoming/outgoing relations, their rationales and review flags, associated accepted ideas, source links, and position-history entries where available. Confirmed idea-to-viewpoint edges are included in the genealogy view. The explorer is read-only and local-first: it does not infer missing relationships or mutate graph data.


### V6.4 Socratic Research Studio
A local-first Socratic Research Studio lets users start from a question and initial position, optionally call the configured V5.1 OpenAI-compatible model for clarifying questions, hidden assumptions, a steelman objection, a thought experiment, and possible tests. Outputs remain editable research drafts. Sessions are stored in the Idea Observatory local data and included in JSON export. Users can explicitly capture a reviewed discussion into the inbox; capture does not accept or promote it into the formal archive. Manual note-taking works without an AI endpoint.


### V6.5 Argument Mapper
The Socratic Research Studio can analyze a user's stated position and response into premises, inference steps, conclusion, hidden assumptions, counterexamples, and weak points. Premises and conclusions are labeled explicit or inferred with a basis; inference steps expose bridge assumptions and strength. The result is an editable draft stored inside the research session and included when the user captures the discussion into the inbox. The mapper refuses to run without user-authored position/response material, avoiding invented arguments.


### V6.6 local backup restore
The Idea Observatory can import a previously exported JSON backup. Import validates the backup schema and record IDs, limits file size to 10 MB, and uses a merge-only policy: records with IDs already present in the browser are preserved, while missing records are appended. It never silently replaces local data. Export and restore cover the Idea Observatory inbox, accepted and archived ideas, and Socratic research sessions; they do not synchronize data across browsers or devices.


### V6.7 Evidence Ledger
Each Idea Observatory inbox or accepted idea can hold a structured evidence ledger. A record captures source title, author or institution, source category, URL, page/paragraph/timestamp locator, the relationship to a claim (supports, challenges, qualifies, undercuts, or contextualizes), the specific claim, excerpt/data, and the user's notes. New entries remain unreviewed until the user explicitly marks them as checked. URL validation permits only HTTP(S), and a record must include a source title plus a locator or excerpt. Evidence entries remain local, follow the idea through acceptance, archive with it, and are included in the existing JSON export/restore. Source category is descriptive metadata, not an automated credibility score; the ledger does not claim that an item proves a conclusion.


### V6.8 Research Workspace
A local-first Research Workspace organizes work around a persistent research question. Users can create projects with a title, core question, scope, status, and next step; link existing Idea Observatory records and Socratic sessions; reopen linked records; and remove links without deleting source material. Projects store references by record ID rather than copying records, so edits to the original idea, evidence ledger, or session remain authoritative. Project data is included in the existing JSON export/restore. Older V6.6/V6.7 backups without a `projects` collection remain importable; project records are merged without overwriting matching IDs. Deleting a project never deletes its linked ideas, evidence, sessions, or course graph nodes.

### V6.9 Evidence Evaluation
Each evidence record supports separate manual assessments of source reliability, method quality, inference strength, conflict with other sources and counterexample effect, with a required rationale. Assessments are local, included in backups, and never automatically change a claim's confidence or source verification status. This is a manual evaluation workflow, not automated literature verification or AI scoring.

### V7.0 Research Knowledge Network
The Knowledge Explorer now opens a read-only research network built from saved project memberships, session captures, argument drafts and evidence relations. Search and type filters expose nodes and clickable incoming/outgoing neighbors. Missing references are omitted; no relationships are inferred. Also normalizes edited session text before capture and fixes opening accepted/archived ideas from a workspace. The existing course graph remains a separate view.

### V7.1 Interactive local graph
Consolidates V6.9 and V7.0 into a main-targeted release. The research network displays a clickable SVG neighborhood with keyboard activation, zoom/reset and a complete directed relationship list. The diagram shows at most 12 distinct neighbors for readability; the list retains all relationships. No graph writes or inferred links. This is a focused neighborhood view, not a force-directed global graph.

### V7.2 Unified research navigation
Adds a shared navigation bar across the five Idea Observatory research views and direct home entry points for projects, Socratic sessions, knowledge exploration and the research network. Course and glossary shortcuts reuse existing functions. Existing legacy research tools and local storage remain unchanged. Navigation does not automatically save unsaved edits.

### V7.3 Research gaps
A read-only diagnostic view lists missing reviewed supporting records, pending evidence checks, user-recorded conflicts, counterarguments, assumptions and test leads. It links back to original ideas or sessions and excludes archived ideas. Findings are deterministic leads based on saved data, not proof of contradiction or absence of external evidence; no AI or new network requests.

### V7.4 Personal research reports
Generate a project-scoped report from saved linked ideas, sessions, argument drafts, evidence assessments, position histories and deterministic gap leads. Includes record IDs, existing source index and missing-link warnings. The browser provides a plain-text Markdown preview and download; no AI synthesis, external retrieval, or automatic citation completion. Reports reflect saved state and do not mutate it.

### V7.5 Stability
Backup validation rejects duplicate idea IDs across states and malformed nested collections. Merge preserves local records regardless of state. Shared research navigation warns when editable form values differ from their initial snapshot; this conservative warning may also appear after some saves and does not cover every legacy navigation path. Browser smoke tests exercise core navigation and local project/report flow.

### V7.6 Project drafts
Project overview edits are saved separately in browser local storage and restored on reopening. The last selected project is remembered. Drafts based on changed formal records require explicit restoration; manual save commits the formal record and clears its draft. Discard resets the editor to saved values. Drafts are browser-local, excluded from formal backup/report export, and do not cover session or evidence editors yet. Shared navigation retains the conservative unsaved warning.

### V7.7 Incremental architecture extraction
The first architecture slice extracts project draft/context persistence into `assets/js/idea-observatory-storage.js`, exposing a small frozen `window.PhilosophyProjectDrafts` API. The UI module consumes this adapter and retains a defensive fallback for load-order failures. The storage module is loaded before the research UI. Storage behavior is tested independently with a mock localStorage; this is an incremental extraction, not a full four-layer rewrite.

### V7.8 Research domain core
Evidence evaluation validation, HTTP(S)-only source URL normalization, research-gap collection and gap labels now live in `assets/js/idea-observatory-domain.js`. The module exposes a frozen `window.PhilosophyResearchDomain` API and loads after persistence but before the UI. Unit tests cover malformed evaluations, unsafe URL schemes, supported URLs and representative gap detection. This is a second incremental extraction; the main UI module still owns rendering and application orchestration.

### V7.9 Research services
A public `PhilosophyResearchServices.createResearchServices(domain)` factory now exposes `buildResearchReport(data, projectId)`, `buildResearchNetwork(data)` and `networkLayout(id, edges, limit)`. These pure services are loaded after the domain core and before the UI. The UI delegates report and graph construction to this API; rendering remains in the UI module. Unit tests call the public service API directly, and the Chromium smoke test checks that the module is available at runtime. This remains a staged extraction, not a full application-layer rewrite.

### V7.10 UI components
The first presentation-layer extraction provides `PhilosophyResearchComponents.createResearchComponents({esc, networkLayout})`, with shared navigation and local graph SVG rendering. Page-specific event handlers remain in the application module. Component tests cover navigation state, graph accessibility and HTML escaping. CI uses the full package syntax-check command to include all extracted modules. No data migrations or layout redesign in this release.

### V7.11 Research data contract
`PhilosophyResearchData` centralizes the stored record envelope, schema version, backup validation and safe merge. Legacy unversioned envelopes remain readable; the next explicit write or export includes `schemaVersion: 1`. Unsupported versions and invalid JSON fail rather than silently replacing the stored data. Record-level fields and existing storage keys remain unchanged. No automatic write on migration, and no change to the separate project draft storage.
