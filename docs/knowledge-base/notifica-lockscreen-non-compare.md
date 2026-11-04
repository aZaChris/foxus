# KB: la notifica del lock screen non compare (canale MIN congelato)

## Sintomo

Attivando "Timeline sul lock screen" non compariva nessuna notifica: né nella tendina né sul
lock screen.

## Causa radice

Il canale Android era creato con importanza `MIN`, che non viene mostrata. Alzarla a `LOW` nel
codice non bastava: Android **congela l'importanza di un canale al momento della creazione**, quindi
sui dispositivi dove il canale esisteva già restava `MIN`.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: messaggio del commit `ed02d79` e commento in `notification.ts`. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

Importanza `LOW` (silenziosa, niente popup, ma visibile) e ID canale cambiato in
`lockscreen-timeline-v2` (`src/features/lockscreen/notification.ts`).

## Lezione per il futuro

Per cambiare importanza, suono o vibrazione di un canale Android serve un **ID canale nuovo**:
modificare quello esistente non ha effetto sui dispositivi già installati.

## Riferimenti

- `src/features/lockscreen/notification.ts`, commit `ed02d79`
