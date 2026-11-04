# Feature Specification: Timeline della giornata

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `811dca2` · **Stato:** completata

## Cosa fa

La giornata come timeline: indicatore "adesso" in tempo reale, attività come blocchi
proporzionali alla durata, creazione/modifica/eliminazione, riepilogo "ora / dopo".

## Decisioni

| Scelta | Perché |
| --- | --- |
| View React Native posizionate con calcolo tempo→pixel, niente `@shopify/react-native-skia` | Il vecchio codice (`legacy-reference/`) usava un canvas Skia; per i requisiti attuali bastano le view (research.md §1) |
| Ora/dopo (`getNowAndNext`) calcolato sul client | La lista del giorno è piccola, non serve una funzione RPC |
| Tabella `activities` (migrazione `0007`), nessuna Edge Function | Riuso del progetto esistente |
| Attività sovrapposte ammesse; fine prima dell'inizio rifiutata nel DB (FR-009) | Vincolo garantito anche lato server |

## Test automatici

- Integration (`tests/integration/timeline/`): create-activity (sovrapposizioni, vincolo fine>inizio), manage-activity (modifica, eliminazione), today-activities (filtro per giorno e per proprietario).
- Unit: `timeline/nowNext`, `timeline/time` (`timeToPosition`, cambio di giorno), `timeline/validation`.

Al commit: 68/68 test verdi.

## QA manuale

Nessuna in sospeso.
