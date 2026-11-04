# KB: da 004 in poi l'app non gira più in Expo Go

## Sintomo

Dopo l'aggiunta degli abbonamenti l'app non partiva più in Expo Go.

## Causa radice

`react-native-purchases` (004) è un modulo nativo non incluso in Expo Go. Poi si sono aggiunti
`react-native-android-widget` (006) e `@notifee/react-native` (007).

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: README (sezione 004) e messaggio del commit `c671c13`. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

Serve una development build: `npx expo prebuild` e `npx expo run:android` (in locale, più
veloce, ma servono Android SDK e JDK) oppure una build EAS. Da questa shell WSL non ci sono `adb`
né SDK: le build su device si fanno da Windows.

## Lezione per il futuro

Dopo ogni modifica ad `app.json` o ai plugin nativi, rigenerare con `npx expo prebuild`.

## Riferimenti

- `README.md` (sezione 004), `QA_CHECKLIST.md` Parte A
