# Publish the portfolio with GitHub Pages

The portfolio is a static site, so it does not need a build step or server-side code.

## 1. Create the repository

1. Sign in to GitHub.
2. Create a new **public** repository named `harsh2912patel.github.io`.
3. Do not initialize it with another README if you plan to upload these files directly.

## 2. Upload the website files

Extract `Harsh_Patel_Portfolio.zip`. Open the `harsh-patel-portfolio` folder and upload these items to the **root** of the new repository:

- `index.html`
- `styles.css`
- `script.js`
- `README.md` (optional)
- `PUBLISHING.md` (optional)
- the `assets` folder, including `Harsh_Patel_Resume.pdf`

Important: `index.html`, `styles.css`, `script.js`, and `assets/` must be at the repository root—not nested one folder deeper.

## 3. Turn on Pages

1. Open the repository's **Settings**.
2. Select **Pages** from the sidebar.
3. Under the build/deployment source, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. After GitHub Pages finishes publishing, the expected site address for this repository name is `https://harsh2912patel.github.io/`.

## 4. Review the live site

Check the desktop and mobile layouts, the resume download, navigation, project filters, contact link, and every repository link. Update project URLs if you publish additional repositories.

## Alternative: local preview

Open `index.html` in a modern browser. Or, from PowerShell inside the extracted folder, run `python -m http.server 8000` and open `http://localhost:8000`.
