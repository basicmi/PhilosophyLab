# Philosophy Lab Architecture Notes

## V5.6 — Guided learning path

V5.6 adds a seven-module learning map over the existing 28 foundational lessons. It does not rewrite course content or the existing philosophy-course-v1 local-storage schema.

### Learning path model

- Seven modules follow the existing course organization.
- Each module maps to exactly four lessons.
- Recommended prerequisite relationships are advisory only; no course is locked.
- Progress uses the existing state.done array.
- Quiz performance uses the existing state.answers and each lesson's existing answer key.
- Unanswered questions are excluded from accuracy.
- Wrong answers are surfaced as review candidates; the lowest-performing module is prioritized.
- When all 28 lessons are marked complete, the next suggested destination is the 19-lesson advanced curriculum.

### Files

- index.html: existing course content, application shell, and shared styles.
- assets/js/v55-shell.js: V5.5 workspace dashboard and navigation.
- assets/js/v56-learning-path.js: V5.6 curriculum map, recommendation model, and learning-path UI.
- tests/site-smoke.cjs: syntax and behavior checks for the learning-path model.
- .github/workflows/deploy-pages.yml: pull-request validation and gated Pages deployment.

### Data compatibility

No migration is required. V5.6 reads existing local learning state and does not introduce a new storage key. The learning-path model is deterministic and testable independently of the browser UI.

### Next

1. Add real browser-level tests for navigation and responsive behavior.
2. Improve mastery evidence beyond a single multiple-choice answer, including written explanation and counterexample quality.
3. Introduce explicit learning objectives and concept-level links while preserving existing lesson content.
