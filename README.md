# Shivam Verma: portfolio site

Static site built with Vite, TypeScript and GSAP. The whole page is written into `index.html` at build time, so it can be read without JavaScript.

```powershell
npm install
npm run dev      # local preview, usually http://localhost:5173
npm run build    # type-check, then write the finished site to dist/
```

## Before it goes live

| What | Where | Why, and what happens if it is skipped |
| --- | --- | --- |
| GitHub, LinkedIn, email, resume | `src/site.ts` | Empty links show their `[ADD_…]` marker as plain text to every visitor. Email needs `mailto:` in front. The resume PDF goes in `public/`. |
| Contact form address | `.env`, copied from `.env.example` | The form posts `{ name, email, message }` as JSON to this address. Without it, visitors are told the form is not connected and nothing is sent. |

- The address must accept JSON from another website (CORS) and answer with a 2xx status. Form services such as Formspree do this; your own API can too, and is better if you want to store or filter messages yourself.
- Everything starting with `VITE_` is public in the finished page. Never put a secret key there.
- Restart `npm run dev`, or build again, after changing `.env`. Vite reads it only at the start.
- `npm run dev` without an address uses a local test reply, so you can see the confirmation. It sends and stores nothing.

## Deploying (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it at https://shivam-vermaaa.github.io/.

- The repo must be named `Shivam-Vermaaa.github.io`. Under any other name the site moves to `/<repo>/`, and the resume link and `base` in `vite.config.ts` need that prefix.
- Once: repo Settings > Pages > Source: **GitHub Actions**.
- The form address is the repo variable `VITE_CONTACT_ENDPOINT` (Settings > Secrets and variables > Actions > Variables). After changing it, run the workflow again.
- To update the resume, save it as `public/resume.pdf`. Word files in `public/` are ignored by git.

## Where things are

- `src/content.ts`: all copy. Client projects are named by what they do; keep company names out of this folder.
- `src/html/`: page sections and drawings. `src/styles/`: tokens and layout.
- `src/motion.ts`: scroll movement. It is not loaded for people who ask for reduced motion.
