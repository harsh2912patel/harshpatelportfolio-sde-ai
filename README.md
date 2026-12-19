# Harsh Patel — Personal Portfolio

A responsive, static portfolio for AI engineering and software engineering applications. Built with HTML, CSS, and vanilla JavaScript so it can be previewed locally and deployed without a build step.

## Preview locally

1. Extract the folder.
2. Open `index.html` in a modern browser.
3. For a local server (optional), open PowerShell in this folder and run:

   ```powershell
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Before publishing

- Verify every project description and make sure it accurately reflects the current state of the project.
- Add the repository URLs for Veridian and The Financial Chronicle if those repositories are public and ready to share.
- Consider adding real screenshots, a demo video, architecture diagrams, and measured results to the case studies. The artwork currently in the cards is illustrative CSS/SVG, not an actual screenshot of an app.
- Confirm the resume PDF is current.

## Deploy

This is a static website; no environment variables or build tools are required. You can deploy the folder to GitHub Pages, Netlify, Cloudflare Pages, or any static web host. Keep `index.html`, `styles.css`, `script.js`, and the `assets` folder together.

## Edit common details

- Main content and project cards: `index.html`
- Colors and responsive layout: `styles.css` (CSS variables are at the top)
- Project case-study modal content and filter behavior: `script.js`
- Resume PDF: `assets/Harsh_Patel_Resume.pdf`
