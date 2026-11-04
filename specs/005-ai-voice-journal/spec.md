# Feature Specification: Diario vocale con AI

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `3a9f28d` · **Stato:** codice completo, deploy e QA in sospeso

## Cosa fa

Registra (max 5 minuti) → trascrive → riassunto dell'umore e feedback → storico delle voci.
Dal redesign del 2026-09-29 diario e umore sono uniti nella tab Reflect.

## Decisioni

| Scelta | Perché |
| --- | --- |
| Edge Function `journal-process` come proxy verso OpenAI | La chiave OpenAI è un vero segreto, non può stare nel client (Principio VII) |
| Audio mai salvato: passa in memoria nella Edge Function, il file locale si cancella subito dopo l'upload | Privacy (Principio IV, research.md §2/§6); niente bucket Storage |
| Nessun `service_role`: le letture/scritture di `journal_entries` passano dalla RLS | La Edge Function tiene solo il segreto OpenAI |
| Consenso esplicito una tantum (`journal_consent_at`), che nomina il provider AI | Il contenuto va a una terza parte |
| Riprova dell'analisi umore inviando solo la trascrizione | Se l'analisi fallisce non serve ritrascrivere |
| Test di integrazione contro la Edge Function e OpenAI reali | Copertura vera, a un piccolo costo per esecuzione (research.md §4) |

## Test automatici

- Integration (`tests/integration/journal/`): journal-process (trascrizione, riprova con trascrizione, rifiuto se non autenticato), record-transcribe, mood-retry, history (vuoto per utente nuovo, ordine, eliminazione, isolamento tra utenti).
- Unit: `journal/validation` (limite di durata).

Al commit: 80/85 test verdi; i 5 falliti erano solo quelli bloccati da funzione non deployata (404) e fixture audio mancante.

## QA manuale e pendenze

- T006: `supabase secrets set OPENAI_API_KEY=…` e deploy di `journal-process`.
- T004/T008/T013: aggiungere `tests/fixtures/journal-test-clip.m4a` (vedi `tests/fixtures/README.md`).
- T019: `QA_CHECKLIST.md` Parte C su device, inclusa la verifica che l'audio non persista.
