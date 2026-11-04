# Feature Specification: Autenticazione utente

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-07-04, commit `478b49f` (insieme a 002) · **Stato:** completata

## Cosa fa

Registrazione con verifica email, accesso con blocco dopo troppi tentativi, reset password,
logout, 2FA TOTP opzionale con codici di backup, cancellazione account.

## Decisioni

| Scelta | Perché |
| --- | --- |
| Supabase hosted (Postgres, Auth, Edge Functions), niente Docker | Nessun server da gestire; `supabase start` resta possibile in locale |
| Accesso tramite Edge Function `auth-signin` con tabella `login_attempts` | Blocco di 15 minuti dopo 4 errori nella finestra, calcolato lato server |
| Stessa risposta 401 per email inesistente e password sbagliata (FR-012) | Non rivelare quali email sono registrate |
| 10 codici di backup monouso, rigenerarli invalida i precedenti (FR-016) | Recupero se si perde l'app TOTP |
| Cancellazione account via Edge Function `account-delete` + FK `on delete cascade` | I dati personali spariscono con l'utente |
| Scansione segreti pre-commit con `execFileSync` invece della shell | I percorsi con parentesi (`app/(auth)/`) rompevano la versione con la shell |

## Test automatici

- Contract: `tests/contract/auth-signin.test.ts` (200/401/429, 401 identico per email mai registrata), `tests/contract/mfa-backup-codes.test.ts` (generazione, riuso rifiutato).
- Integration (`tests/integration/auth/`): signup-verify, signin-session (persistenza sessione, blocco dopo 5 tentativi), password-reset, signout (refresh token revocato), mfa, account-deletion (cascata e accesso bloccato).
- Unit: `tests/unit/auth/validation.test.ts` (email, password ≥8 con lettera e cifra), `routeGuard.test.ts` (redirect per utente non verificato o non autenticato, niente loop).

Al commit: 46/46 test verdi (001+002), build TypeScript pulita.

## QA manuale

Nessuna in sospeso: tutto coperto dai test su Supabase reale.
