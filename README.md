# Amit Kushwaha | Data Analyst Portfolio

Recruiter-focused React portfolio showcasing original analytics projects, Power BI and Excel dashboard screenshots, experience and education.

## Run locally

Install Node.js 22 and Git. Open this project folder in VS Code, then run:

```powershell
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Run `npm run build` to create production files and `npm run preview` to preview them.

## Publish to GitHub Pages

1. Create a new public repository named `data-analyst-portfolio` under your GitHub account. Do not initialize the repository with a README, .gitignore, or license; this project already contains the necessary files.
2. Review the public PDF, profile picture, email, and all dashboard screenshots before publishing.
3. Open a terminal inside this folder (the same folder containing package.json).
4. Run:

```powershell
git init
git add .
git commit -m "Create data analyst portfolio"
git branch -M main
git remote add origin https://github.com/Amit-kushwaha12/data-analyst-portfolio.git
git push -u origin main
```

5. In your repository, open Settings > Pages > Build and deployment > Source, and select GitHub Actions.
6. In Actions, select **Deploy portfolio to GitHub Pages** and run the workflow if the first push occurred before Pages was configured.
7. After deployment succeeds, see the published URL in Settings > Pages. For the repository above, the expected address is https://amit-kushwaha12.github.io/data-analyst-portfolio/.

The included workflow builds and deploys the static React portfolio to GitHub Pages on future pushes to main.

## Update content

- `src/data.js`: profile details, skills, experience, project case studies, source URLs and metrics.
- `public/assets/`: original photo, dashboard screenshots, resume PDF and preview.
- `src/components/`: project and contact components.
- `src/App.jsx`: page sections.
- `src/styles.css`: responsive theme.

The contact form prepares an email draft for the visitor to review and send using Gmail, Outlook or their own email app. It does not submit messages to a server; no API keys or paid backend are needed. Only include verified live dashboard or certificate URLs.

## Technology

React, Vite, Tailwind CSS, Lucide React, Framer Motion.
