#!/bin/bash
# range le dossier sortie/ dans une branche à part (écrasée à chaque fois)
set -e
mkdir -p sortie; echo "$GITHUB_SHA $(date -u)" > sortie/version.txt
R="https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY"
D=$(mktemp -d); cp -R sortie/. "$D/"; cd "$D"
git init -q -b "$1"; git config user.name robot; git config user.email robot@users.noreply.github.com
git add -A; git commit -qm "Fichiers fabriqués"; for i in 1 2 3 4; do git push -qf "$R" "$1" && exit 0; sleep $((i*8)); done; exit 1
