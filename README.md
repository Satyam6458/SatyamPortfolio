# Satyam Shukla Portfolio

React-based static portfolio built from the resume PDFs in this folder.

## What is included

- Responsive hero section with profile photo
- Resume-backed summary, skills, experience, projects, education, and contact sections
- Dedicated Android, iOS, and AWS focus cards
- Direct links to the live project URLs from the resume
- Download buttons for the resume and CV PDFs

## Local preview

Serve the folder with any static server, for example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy to GitHub Pages

1. Create a new GitHub repository, for example `satyam-portfolio`.
2. Add the remote from this folder:

```bash
git remote add origin https://github.com/<your-username>/satyam-portfolio.git
git push -u origin main
```

3. Open the repo on GitHub.
4. Go to `Settings` > `Pages`.
5. Under `Build and deployment`, set `Source` to `GitHub Actions`.
6. Push this repo to `main`.
7. GitHub Actions will deploy automatically on every push to `main`.
8. Wait for the workflow to finish.
9. Open the URL shown by GitHub Pages, usually:

```text
https://<your-username>.github.io/satyam-portfolio/
```

The site is static, so no build step is required.
If you want an offline-safe version later, I can convert this to a bundled Vite setup.
