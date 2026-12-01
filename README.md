# Philosophy Lab

Philosophy Lab is a static, browser-based philosophy learning and research workspace.

## V5.6 guided learning and workspace foundation

The V5.5 workspace shell reorganizes the existing course and research tools into six workspaces. V5.6 adds a guided learning path across the existing seven modules and 28 foundational lessons.

1. Learning
2. Concepts & Knowledge
3. Logic & Arguments
4. Research
5. Dialogue & Thought Experiments
6. Personal Philosophy Archive

The legacy learning modules remain in index.html during this gradual migration. The new workspace is an entry-point and navigation layer; it does not replace course content or change the existing local-storage schema.

## Run locally

Open index.html in a modern browser. The current application and its learning content remain client-side. The V5.5 shell is loaded from assets/js/v55-shell.js; the V5.6 guided learning path is loaded from assets/js/v56-learning-path.js.

## Test

Requires Node.js 20 or later:

    npm test
    npm run check

The smoke test parses the inline legacy JavaScript and the V5.5 shell, checks the workspace registry, and verifies that the GitHub Actions workflow includes pull-request validation.

## Publish with GitHub Pages

Pushes to main run validation before deployment. Pull requests run the same validation without deploying the site.

## Data and privacy

- Learning progress is stored in browser local storage and is not automatically synchronized between devices.
- Export a backup before clearing browser data or moving to another browser/device.
- AI-assisted features require a user-configured compatible endpoint.
- Never commit API keys, passwords, personal research notes, or exported backups to this public repository.
