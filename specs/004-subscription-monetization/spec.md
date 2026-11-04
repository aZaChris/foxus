# Feature Specification: Abbonamento

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `c671c13` · **Stato:** codice completo, QA su device in sospeso

## Cosa fa

Vedere i piani, abbonarsi, ripristinare un acquisto, gestire l'abbonamento tramite RevenueCat.
Nessuna funzione esistente (abitudini, umore, timeline) è bloccata dal paywall.

## Decisioni

| Scelta | Perché |
| --- | --- |
| RevenueCat come fonte di verità degli entitlement, con `auth.uid()` come App User ID | L'abbonamento segue l'account, non il dispositivo; nessuna tabella o Edge Function (research.md §2/§3) |
| "Gestisci abbonamento" apre la schermata nativa dello store | Principio II: non ricostruire ciò che fa la piattaforma |
| Avviso alla cancellazione account se c'è un abbonamento attivo | Cancellare l'account non annulla la fatturazione nello store |
| Solo la chiave pubblica RevenueCat in `.env` | Principio VII |
| Nuova dipendenza nativa `react-native-purchases` | Da qui Expo Go non basta più: serve una dev build |

## Test automatici

- Unit: `tests/unit/subscription/entitlement.test.ts` (entitlement attivo, scaduto, diverso, assente; dettagli di rinnovo).

Al commit: 74/74 test verdi. Acquisto, ripristino e gestione non sono testabili con Jest (research.md §4).

## QA manuale

In sospeso: `QA_CHECKLIST.md` Parte B (acquisto, ripristino, gestione, "niente di esistente è bloccato") su device con account di license-testing. Task originali in sospeso: T010, T013, T017.
