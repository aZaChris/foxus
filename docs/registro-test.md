# Registro dei test

Ogni esecuzione rilevante di `npm test` (unit + contract + integration contro il Supabase reale)
e `npx tsc --noEmit`. Le esecuzioni fino al 2026-07-04 sono ricostruite dai messaggi dei commit.
Il dettaglio di cosa copre ogni test è nella sezione "Test automatici" di `specs/NNN-*/spec.md`.

| Data | Commit | Risultato | Note |
| --- | --- | --- | --- |
| 2026-07-04 | `478b49f` (001, 002) | 46/46 ✅, tsc ✅ | |
| 2026-07-04 | `811dca2` (003) | 68/68 ✅, tsc ✅ | |
| 2026-07-04 | `c671c13` (004) | 74/74 ✅, tsc ✅ | Acquisto/ripristino/gestione solo in QA manuale |
| 2026-07-04 | `3a9f28d` (005) | 80/85 ⚠️, tsc ✅ | 5 falliti attesi: `journal-process` non deployata, fixture audio mancante |
| 2026-07-04 | `77385a4` (006) | 86/91 ⚠️, tsc ✅ | Stessi 5 di 005 |
| 2026-09-18 | `7365d10` (rebrand) | non registrato | |
| 2026-09-29 | `ed02d79` (redesign, 007) | non registrato | |
| 2026-11-04 | `c5f9016` | 59/94 ❌, tsc ✅ | Unit 11/11 file ok. Tutti i 20 file contract/integration falliscono: `SUPABASE_SERVICE_ROLE_KEY` in `.env` non è una chiave valida, vedi [KB](knowledge-base/test-backend-chiave-service-role.md) |

## QA manuale su device

Elenco completo in `QA_CHECKLIST.md`. Stato al 2026-11-04: nessuna voce spuntata.

| Parte | Feature | Stato |
| --- | --- | --- |
| A | Setup Android Studio / dev build | da fare |
| B | 004 abbonamento (RevenueCat) | da fare |
| C | 005 diario vocale (OpenAI) | da fare, prima deploy di `journal-process` e fixture audio |
| D | 006 widget Now & Next | da fare |
| E | 007 timeline sul lock screen | da fare |
