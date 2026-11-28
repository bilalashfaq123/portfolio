# Deploying muhammadbilalashfaq.online

How it works: you push to `main` → a GitHub Action builds the site and publishes the
built files to the `deploy` branch → cPanel pulls `deploy` over HTTPS and copies it
into `/home/theasse1/muhammadbilalashfaq.online` (see `public/.cpanel.yml`).

The repository is public, so cPanel needs no SSH key or token to pull it.

## One-time cPanel setup
1. Git Version Control → Create
   - Clone URL: `https://github.com/bilalashfaq123/portfolio.git`
   - Repository Path: `repositories/portfolio`
   - Repository Name: `portfolio`
2. Manage → Basic Information → Checked-Out Branch → `deploy` → Update.
3. Pull or Deploy → Update from Remote → Deploy HEAD Commit.
4. SSL/TLS Status → Run AutoSSL for muhammadbilalashfaq.online.

If you change the Repository Path or the domain's document root, update
`REPO` / `DEPLOYPATH` in `public/.cpanel.yml`, commit and push.

## Updating the site
Edit, commit, `git push`. Wait for the Action (GitHub → Actions) to go green, then in cPanel:
Git Version Control → portfolio → Manage → Pull or Deploy → Update from Remote → Deploy HEAD Commit.
