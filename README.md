# Muhammad Bilal Ashfaq — Portfolio

React + Vite single-page portfolio.

## Edit content
All text (profile, systems, skills, experience, credentials) lives in `src/data/profile.js`.
Add your GitHub URL to `profile.github` and GitHub links appear automatically.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
```

## Deploy to cPanel
1. `npm run build`
2. In cPanel **File Manager**, open `public_html` (or the domain's document root;
   for an addon domain or subdomain cPanel shows the folder it created).
3. Upload everything **inside** `dist/`, including the hidden `.htaccess`
   (enable "Show Hidden Files" in File Manager settings). Easiest: zip the
   contents of `dist/`, upload the zip, then **Extract**.
4. Run AutoSSL in cPanel (SSL/TLS Status) so HTTPS works; `.htaccess` redirects to HTTPS.

The build uses relative paths, so it also works from a subfolder.

## Résumé
Source: `resume/resume.html`. To regenerate the PDF, print it to PDF (A4, background graphics on)
and copy it to `public/Muhammad-Bilal-Ashfaq-Resume.pdf`.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → import the repo**. It auto-detects Vite
   (build: `npm run build`, output: `dist`). Click **Deploy**.

Or from the terminal: `npx vercel` (then `npx vercel --prod`).
