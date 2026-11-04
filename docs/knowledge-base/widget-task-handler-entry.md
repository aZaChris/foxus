# KB: il task del widget Android va registrato fuori da React

## Sintomo

Il widget doveva aggiornarsi anche con l'app chiusa, ma il task handler registrato dentro
l'app non veniva eseguito in quel caso.

## Causa radice

Android esegue il task del widget senza UI (headless): il codice dentro l'albero React non viene
caricato. `registerWidgetTaskHandler` deve stare al livello più alto del file di ingresso.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: README (sezione 006) e messaggio del commit `77385a4`. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

`package.json` ha `"main": "./index.js"`: `index.js` riproduce quello che fa
`expo-router/entry` e in più chiama `registerWidgetTaskHandler`.

## Lezione per il futuro

Quando si aggiorna `expo-router`, controllare che `index.js` corrisponda ancora al suo entry
interno.

## Riferimenti

- `index.js`, `package.json`, `README.md` (sezione 006), commit `77385a4`
