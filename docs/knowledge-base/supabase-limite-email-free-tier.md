# KB: le email di autenticazione si bloccano nei test (limite del piano gratuito)

## Sintomo

I test di verifica email e reset password fallivano in modo intermittente.

## Causa radice

Il piano gratuito di Supabase limita moltissimo le email di autenticazione in uscita.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: README, punto 5. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

I test usano l'API admin `generateLink` invece di leggere una casella reale (niente SMTP o
Mailpit locale). L'unico invio reale rimasto, `resetPasswordForEmail`, viene chiamato una sola
volta in tutta la suite.

## Lezione per il futuro

Per testare di più l'invio reale configurare un provider SMTP personalizzato nella dashboard.

## Riferimenti

- `README.md` punto 5, `tests/integration/auth/password-reset.test.ts`
