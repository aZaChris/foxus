# KB: dopo una schermata nuova il typecheck fallisce su Link e router.push

## Sintomo

`npx tsc --noEmit` dava errori su `Link`/`router.push` verso una schermata appena aggiunta in
`app/`.

## Causa radice

Con `typedRoutes` attivo i tipi delle rotte sono generati da expo-router in `.expo/types`, e
vengono rigenerati solo quando gira il dev server.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: README, punto 6. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

Dopo aver aggiunto una schermata, avviare brevemente `npx expo start` prima del typecheck.

## Lezione per il futuro

Un errore di tipo su una rotta nuova di solito vuol dire tipi non rigenerati, non codice sbagliato.

## Riferimenti

- `app.json` (`experiments.typedRoutes`), `README.md` punto 6
