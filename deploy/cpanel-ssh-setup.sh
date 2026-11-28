#!/bin/bash
# Run once in cPanel > Terminal, after importing the portfolio_deploy key in SSH Access.
#
# cPanel's Git Version Control only offers ~/.ssh/id_rsa to GitHub. This adds a host
# alias, github-portfolio, that makes git use ~/.ssh/portfolio_deploy instead, the same
# way biya_deploy is set up. Existing entries in ~/.ssh/config are left untouched.
#
# Afterwards clone with:  git@github-portfolio:bilalashfaq123/portfolio.git
set -e

KEY="$HOME/.ssh/portfolio_deploy"
CONFIG="$HOME/.ssh/config"

mkdir -p "$HOME/.ssh"
chmod 700 "$HOME/.ssh"

if [ ! -f "$KEY" ]; then
  echo "Missing $KEY. Import the private key in cPanel > SSH Access > Import Key, name: portfolio_deploy"
  exit 1
fi
chmod 600 "$KEY"

touch "$CONFIG"
chmod 600 "$CONFIG"
if grep -q "^Host github-portfolio$" "$CONFIG"; then
  echo "github-portfolio already in $CONFIG, leaving it as is."
else
  cat >> "$CONFIG" <<'EOF'

Host github-portfolio
  HostName github.com
  User git
  IdentityFile ~/.ssh/portfolio_deploy
  IdentitiesOnly yes
EOF
  echo "Added github-portfolio to $CONFIG"
fi

touch "$HOME/.ssh/known_hosts"
if ! grep -q "^github.com " "$HOME/.ssh/known_hosts"; then
  ssh-keyscan -t rsa,ecdsa,ed25519 github.com >> "$HOME/.ssh/known_hosts" 2>/dev/null
fi

echo "Testing the connection (GitHub replies 'successfully authenticated'):"
ssh -T git@github-portfolio || true
