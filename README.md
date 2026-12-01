# Philosophy Lab

A static, browser-based philosophy learning and reasoning workspace.

## Publish with GitHub Pages

This repository is configured to deploy the repository root to GitHub Pages whenever a commit is pushed to `main`.

1. Put the latest Philosophy Lab single-file application at the repository root and name it **`index.html`**.
2. Commit and push to `main`.
3. Open **Actions** and wait for **Deploy Philosophy Lab to GitHub Pages** to finish.
4. The Pages URL will be shown in the workflow's deployment summary. It normally has the form:
   `https://basicmi.github.io/PhilosophyLab/`

The workflow attempts to enable GitHub Pages automatically. If GitHub requires a one-time manual selection, open **Settings → Pages → Build and deployment**, choose **GitHub Actions**, and save.

## Notes

- This is a static site. No application server or database is required.
- User-side progress is stored in the browser's local storage. It is local to that browser/device and is not automatically synchronized.
- AI-assisted features require the user's own compatible model endpoint and configuration. A locally hosted endpoint may need CORS configuration to allow requests from the GitHub Pages origin.
- Never commit API keys, passwords, or other secrets into this public repository.
