# V5.5 Architecture Notes

## Migration principle

V5.5 is an incremental refactor. The existing single-file application remains the source of truth for course content, learning state, and established research tools while the navigation layer is separated first.

## Current layers

- index.html: legacy application shell, course content, and existing modules.
- assets/js/v55-shell.js: workspace registry, new home dashboard, navigation dispatch, and workspace search.
- tests/site-smoke.cjs: syntax and structural smoke tests.
- .github/workflows/deploy-pages.yml: pull-request validation and gated GitHub Pages deployment.

## Six workspaces

| Workspace | Responsibility |
|---|---|
| Learning | Courses, review, flashcards, learning path |
| Concepts | Glossary, knowledge map, philosophers, history |
| Logic | Propositional/predicate/modal logic and argument checking |
| Research | Research projects, sources, papers, synthesis |
| Dialogue | Socratic tutor, debate, thought experiments |
| Personal archive | Viewpoint history, belief network, long-term notes |

## Data compatibility

V5.5 does not change the existing philosophy-course-v1 local-storage key or rewrite saved records. The new dashboard reads only the small progress fields it needs and falls back safely if local storage is unavailable.

## Next migration steps

1. Extract shared design tokens and layout primitives.
2. Move course data and glossary into versioned data files.
3. Introduce a storage adapter with schema versioning and backup validation.
4. Extract logic, research, debate, and archive modules one at a time.
5. Add browser-level navigation and responsive-layout tests before removing legacy code.
