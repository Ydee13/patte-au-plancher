#!/bin/bash
# lance l'application dans un téléphone Android simulé et prend des photos d'écran
set -x
mkdir -p sortie/android
adb wait-for-device
adb shell settings put global window_animation_scale 0
adb shell settings put system accelerometer_rotation 0
adb shell settings put global hide_error_dialogs 0
adb shell settings put secure immersive_mode_confirmations confirmed
sleep 45
sleep 5
adb install -r "$1"
adb logcat -c
adb shell am start -W -n me.angelovds.patteauplancher/.MainActivity
calme(){ for q in com.android.launcher3 com.android.quickstep; do adb shell am force-stop $q; done; adb shell pm disable-user --user 0 com.android.launcher3; }
shot(){ adb exec-out screencap -p > "sortie/android/$1.png"; }
sleep 12; shot 01-demarrage
sleep 60; shot 02-accueil
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${S%x*}; H=${S#*x}; echo "taille $W $H"
adb shell settings put system user_rotation 1; sleep 10; calme; sleep 8; shot 03-accueil-couche
# touche Entrée = Démarrer
adb shell input tap $((H*30/100)) $((W*92/100)); sleep 40; shot 04-course
sleep 20; shot 05-course
adb shell input keyevent 4; sleep 6; shot 06-pause-bouton-retour
adb shell input keyevent 4; sleep 4; shot 07-reprise
adb shell pm enable com.android.launcher3; adb shell input keyevent 3; sleep 4; shot 08-bureau
adb shell am start -n me.angelovds.patteauplancher/.MainActivity; sleep 8; shot 09-retour
adb logcat -d > sortie/android/journal.txt
grep -iE "FATAL|AndroidRuntime|Capacitor/Console|chromium.*(ERROR|CONSOLE)" sortie/android/journal.txt | tail -60 > sortie/android/erreurs.txt
adb shell dumpsys package me.angelovds.patteauplancher | grep -E "version|Sdk|permission" > sortie/android/infos.txt
true
