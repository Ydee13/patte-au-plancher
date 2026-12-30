#!/bin/bash
# signe le fichier du Play Store : signer.sh entrée.aab sortie.aab  (la clé reste hors du dépôt)
P=$(grep 'Mot de passe' /home/claude/cle/cle-android.txt | sed 's/.*: //')
export KP="$P"; cp "$1" "$2" && jarsigner -keystore /home/claude/cle/patte-au-plancher.keystore -storepass:env KP -keypass:env KP -sigalg SHA256withRSA -digestalg SHA-256 "$2" patte | tail -1 && jarsigner -verify "$2" | head -2
