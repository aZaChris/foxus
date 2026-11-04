# Feature Specification: Abitudini e umore

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `478b49f` · **Stato:** completata

## Cosa fa

Abitudini giornaliere con streak, registrazione di umore ed energia (1–5) dietro un consenso
una tantum, storico di completamenti e umore.

## Decisioni

| Scelta | Perché |
| --- | --- |
| Streak calcolate in lettura dalla funzione Postgres `get_habits`, non salvate | Niente da ricalcolare se cambia la logica, niente valori stantii dopo un giorno saltato (research.md §1) |
| Completamento dello stesso giorno idempotente (upsert) | Un doppio tap non raddoppia la streak |
| Consenso umore salvato una volta (`mood_consent_at`) | Dato sensibile, Principio IV |
| Nei log solo evento ed esito, mai i valori di umore/energia | Principio IV |
| Vincoli 1–5 anche nel database | La validazione client non basta |
| Migrazioni `0004`–`0006`, nessuna Edge Function nuova | Riuso del progetto Supabase di 001 |

## Test automatici

- Contract: `tests/contract/get-habits.test.ts` (streak che cresce, si azzera dopo un giorno saltato conservando la più lunga, completamento doppio non conteggiato).
- Integration: `habits/streak`, `habits/history` (ultimi 7 giorni), `mood/mood-log` (consenso, più voci al giorno, rifiuto fuori 1–5 nel DB), `mood/history`.
- Unit: `habits/validation` (titolo 1–100 caratteri), `mood/validation` (interi 1–5).

## QA manuale

Nessuna in sospeso.
