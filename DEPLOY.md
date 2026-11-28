# Deploying muhammadbilalashfaq.online

How it works: you push to `main` → a GitHub Action builds the site and publishes the
built files to the `deploy` branch → cPanel pulls `deploy` and copies it into the
domain's folder (`.cpanel.yml`).

Keys: `Keys/portfolio_deploy` (private, goes to cPanel) and `Keys/portfolio_deploy.pub`
(public, goes to GitHub). `Keys/` is gitignored. Never commit or share the private key.

## 1. Create the GitHub repository
github.com → New repository → name `portfolio`, owner `bilalashfaq123`, **Private**,
no README / .gitignore / license (it must be empty). Then push (done for you):
`git remote add origin https://github.com/bilalashfaq123/portfolio.git && git push -u origin main`

## 2. Let the Action publish the deploy branch
Repo → Actions: the "Build and publish deploy branch" run should go green and a
`deploy` branch appears. If it fails with a permissions error: Settings → Actions →
General → Workflow permissions → "Read and write permissions" → Save, then re-run.

## 3. Add the public key to GitHub
Repo → Settings → Deploy keys → Add deploy key. Title `cpanel-portfolio`, paste the
whole of `Keys/portfolio_deploy.pub`, leave "Allow write access" **off**.

## 4. Point the domain at your hosting
At the registrar where you bought the domain, set the nameservers to the same ones
theassetmakers.com uses (HostNext). DNS can take up to 24 hours.

## 5. Add the domain in cPanel
cPanel → Domains → Create a New Domain → `muhammadbilalashfaq.online`. Untick "Share
document root". Note the document root it shows (expected
`/home/theasse1/muhammadbilalashfaq.online`). If it differs, edit `DEPLOYPATH` in
`public/.cpanel.yml`, commit and push.

## 6. Import the private key in cPanel
cPanel → SSH Access → Manage SSH Keys → Import Key. Name: `portfolio_deploy`.
Paste the whole of `Keys/portfolio_deploy` (from `-----BEGIN` to `-----END`),
leave passphrase empty, Import.

## 7. Run the SSH setup script (makes git use this key instead of id_rsa)
cPanel → Terminal, paste the contents of `deploy/cpanel-ssh-setup.sh` and press Enter
(or upload it and run `bash cpanel-ssh-setup.sh`). It should end with
"Hi bilalashfaq123/portfolio! You've successfully authenticated".

No Terminal? Use File Manager (Settings → Show Hidden Files), open `/home/theasse1/.ssh/config`,
add the `Host github-portfolio` block from the script at the end, and save.

## 8. Clone in Git Version Control
cPanel → Git Version Control → Create. Clone URL:
`git@github-portfolio:bilalashfaq123/portfolio.git`
Repository Path: `repositories/portfolio`. Name: `portfolio`. Create.
Then Manage → Basic Information → Checked-Out Branch → `deploy` → Update.

## 9. Deploy
Manage → Pull or Deploy → Update from Remote → Deploy HEAD Commit.

## 10. SSL
cPanel → SSL/TLS Status → Run AutoSSL. Then open https://muhammadbilalashfaq.online.

## Updating the site later
Edit, commit, `git push`. Wait for the Action to finish, then in cPanel:
Update from Remote → Deploy HEAD Commit.
