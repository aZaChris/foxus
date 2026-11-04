# Feature Specification: Widget Android "Now & Next"

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `77385a4` · **Stato:** codice completo, QA su device in sospeso

## Cosa fa

Widget nella home di Android con l'attività in corso e la prossima, aggiornato in background e
che apre l'app al tocco.

## Decisioni

| Scelta | Perché |
| --- | --- |
| `react-native-android-widget` | Layout in JSX/TypeScript invece di Kotlin scritto a mano |
| Riuso di `getNowAndNext` di 003 e della tabella `activities` | Nessun backend nuovo, nessuna logica duplicata |
| `index.js` personalizzato come entry (`main` in package.json) | `registerWidgetTaskHandler` deve stare fuori dall'albero React perché gira senza UI; da rivedere se `expo-router/entry` cambia |
| Aggiornamento ogni 30 minuti | Minimo imposto da Android (`updatePeriodMillis`), non una scelta di prodotto |

## Test automatici

- Unit: `tests/unit/widget/widgetState.test.ts` (`toWidgetState`: non autenticato, vuoto, ora+dopo, solo ora, solo dopo, niente rimasto).

Al commit: 86/91 (i 5 falliti sono le pendenze note di 005).

## QA manuale

In sospeso: `QA_CHECKLIST.md` Parte D (aggiunta del widget, aggiornamento da solo, apertura dell'app, utente non autenticato). Task originali: T007, T009, T011, T012.
