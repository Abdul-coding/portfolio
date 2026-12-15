# Abdul Rahman — Portfolio

A single-page portfolio built from Abdul Rahman's resume: React + TypeScript + Tailwind CSS, bundled with Vite.

## Design direction

Deep claret, pink and tomato with heavy `Archivo` type. The hero demonstrates the claim it makes: visitors send traffic at the name, and it only stays standing while the single-flight cache lock is on.

Colours for both themes are CSS variables at the top of `src/index.css`. Project card colours are set per project in `src/data.ts`; keep them deep, because the text on them is always light.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Dynamic resume download (Google Drive)

The "download resume" buttons (nav, hero, contact) fetch whatever file currently sits in one Google Drive folder — so updating your resume is just "replace the file in that folder," no redeploy needed.

**One-time setup:**

1. **Create the folder.** In Google Drive, make a folder (e.g. "Resume") and keep exactly one file in it — your latest resume PDF. Whatever file is there is what gets served.
2. **Share it publicly.** Right-click the folder → Share → General access → "Anyone with the link" → Viewer. (The file inside inherits this.)
3. **Get the folder ID.** Open the folder in Drive; the ID is the string after `/folders/` in the URL, e.g. `https://drive.google.com/drive/folders/`**`1AbCdEfGhIjKlmNoPQRstuVWxyz`**.
4. **Create a Google Cloud API key.**
   - Go to [console.cloud.google.com](https://console.cloud.google.com) → create/select a project.
   - APIs & Services → Library → enable **Google Drive API**.
   - APIs & Services → Credentials → Create Credentials → API key.
   - Restrict the key: under "API restrictions" limit it to Google Drive API. Under "Application restrictions" you can lock it to your deployed domain(s) once you know them (HTTP referrers).
5. **Add both values locally:**
   ```bash
   cp .env.example .env
   ```
   then fill in:
   ```
   VITE_RESUME_DRIVE_FOLDER_ID=1AbCdEfGhIjKlmNoPQRstuVWxyz
   VITE_GOOGLE_DRIVE_API_KEY=AIzaSy...
   ```
6. **Add the same two variables to your host** (Vercel/Netlify: Project Settings → Environment Variables) so the deployed build has them too.

From then on: swap the file in that Drive folder whenever you update your resume — the site picks it up automatically on next page load, no code or repo changes required.

**Fallback behavior:** if the env vars aren't set, or the Drive API call fails for any reason (network, quota, folder made private, etc.), the button silently falls back to a static file at `public/Abdul_Resume_Node.pdf`. Drop a PDF there with that name as a safety net.

**Local tip:** Vite only reads `.env` when the dev server starts. After editing `.env`, stop and re-run `npm run dev`.

## Edit the content

Everything text-based (name, bullets, projects, skills, links) lives in one file:

```
src/data.ts
```

Update it and the whole site updates — no need to touch components.

Two things worth doing before you deploy:

1. Replace the placeholder `linkedin` and `github` URLs in `src/data.ts` with your real profile links.
2. Drop your resume PDF into `public/` and update `resumeFile` in `src/data.ts` if you want a "download resume" link (not wired into the UI yet — add a link using `profile.resumeFile` wherever you'd like it, e.g. in `Contact.tsx`).

## Motion

- `NameLetters.tsx`: the name drops in, leans away from the cursor, tips over when pressed, and falls under load.
- `TrafficStream.tsx`: canvas simulation of requests, the lock and the database. It only runs while on screen.
- `src/motion.ts`: scroll reveal (add `data-reveal` to an element) and the active menu item.

With `prefers-reduced-motion` on, all of it is replaced by the finished, still state.

## Project structure

```
src/
  data.ts              # all content — edit this first
  App.tsx              # page composition
  index.css            # tailwind + base styles
  components/
    Nav.tsx            # header, scroll progress, phone menu
    Hero.tsx
    NameLetters.tsx
    TrafficStream.tsx
    Results.tsx        # headline numbers
    Projects.tsx
    Experience.tsx
    Skills.tsx
    Education.tsx
    Contact.tsx
```

## Deploy (Netlify)

Build settings are in `netlify.toml` (`npm run build` → publish `dist/`). Production build has been verified locally.

### Option A — Drag & drop (fastest, one-time)

1. Run `npm run build` locally (creates `dist/`).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Deploy manually**.
3. Drag the `dist` folder onto the upload area.
4. Site Settings → **Environment variables** → add:
   - `VITE_RESUME_DRIVE_FOLDER_ID`
   - `VITE_GOOGLE_DRIVE_API_KEY`
5. **Trigger a redeploy** after adding env vars (manual deploys don’t bake env vars in unless you rebuild with them — for drag & drop, env vars only matter if you switch to continuous deploy / build on Netlify).

For the resume Drive feature on a manual drag-and-drop deploy, either rebuild locally *after* your `.env` is filled (Vite inlines `VITE_*` at build time), or use Option B so Netlify builds with those variables.

### Option B — Git + continuous deploy (recommended)

1. Create a GitHub repo and push this project (keep `.env` out of git — it’s already in `.gitignore`).
2. In Netlify: **Add new site** → **Import an existing project** → pick the repo.
3. Build settings are auto-detected from `netlify.toml`. Confirm:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Before first deploy, add env vars:
   - `VITE_RESUME_DRIVE_FOLDER_ID`
   - `VITE_GOOGLE_DRIVE_API_KEY`
5. Deploy. Every push to `main` redeploys automatically.

### After deploy

- If your Google API key has **HTTP referrer** restrictions, add your Netlify domain (e.g. `https://yoursite.netlify.app/*`).
- Optional: Site settings → Domain management → add a custom domain.

Works the same on Vercel or GitHub Pages — static Vite output in `dist/`.
