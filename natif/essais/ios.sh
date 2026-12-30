#!/bin/bash
# lance l'application dans un iPhone et un iPad simulés et prend des photos d'écran
set -x
mkdir -p sortie/ios
xcrun simctl list devicetypes runtimes > sortie/ios/appareils.txt
essai(){ # nom, modèle
  ID=$(xcrun simctl list devices available | grep -F "$2 (" | tail -1 | grep -oE '[0-9A-F-]{36}')
  [ -z "$ID" ] && ID=$(xcrun simctl create "essai-$1" "$2")
  [ -z "$ID" ] && { echo "pas de $2"; return; }
  xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b
  xcrun simctl install "$ID" "$APP"
  xcrun simctl spawn "$ID" log stream --level debug --predicate 'processImagePath CONTAINS "App.app"' > "sortie/ios/$1-journal.txt" 2>&1 & L=$!
  xcrun simctl launch "$ID" me.angelovds.patteauplancher
  sleep 5; xcrun simctl io "$ID" screenshot "sortie/ios/$1-01-demarrage.png"
  sleep 70; xcrun simctl io "$ID" screenshot "sortie/ios/$1-02-accueil.png"
  sleep 30; xcrun simctl io "$ID" screenshot "sortie/ios/$1-03-accueil.png"
  kill $L; xcrun simctl shutdown "$ID"
  tail -c 300000 "sortie/ios/$1-journal.txt" > x && mv x "sortie/ios/$1-journal.txt"
}
essai iphone "iPhone 17 Pro Max"
essai ipad "iPad Pro 13-inch (M5)"
true
