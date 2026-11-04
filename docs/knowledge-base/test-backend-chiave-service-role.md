# KB: i test contract e integration falliscono con "Invalid login credentials"

## Sintomo

Il 2026-11-04 `npm test` dava 59/94: tutti gli unit verdi, tutti i 20 file contract/integration
rossi con `AuthApiError: Invalid login credentials` o
`Cannot read properties of null (reading 'access_token')`. Al 2026-07-04 la stessa suite era verde.

## Causa radice

I test creano un utente con `admin.auth.admin.createUser(...)` (client con
`SUPABASE_SERVICE_ROLE_KEY`) e poi fanno login con quella password. Nel `.env` attuale la
service role key non è valida (26 caratteri: né un JWT né una chiave `sb_secret_…`), quindi
`createUser` fallisce. I test non controllano l'`error` di `createUser`, così l'errore emerge
solo dopo, al login, con un messaggio fuorviante.

## Come l'abbiamo confermata

- Lanciando jest senza `--env-file` l'errore era diverso ("Missing EXPO_PUBLIC_SUPABASE_URL"):
  i test vanno sempre lanciati con `npm test`, che passa `--env-file=.env`.
- URL e anon key in `.env` puntano allo stesso progetto (`ref` del JWT anon = `ekjrgcxyefapypvvnmrf`).
- La service role key ha una lunghezza incompatibile con una chiave reale (controllata solo la
  lunghezza, non il valore).

## Risoluzione

Da fare: copiare la chiave vera da Supabase (Project Settings → API → `service_role` / secret key)
in `SUPABASE_SERVICE_ROLE_KEY` nel `.env` locale (mai committata, Principio VII) e rilanciare
`npm test`.

## Lezione per il futuro

Negli helper di test controllare sempre `error` delle chiamate admin, altrimenti una
configurazione sbagliata si presenta come un bug di login. Dopo aver cambiato macchina o `.env`,
rilanciare la suite prima di fidarsi dei risultati.

## Riferimenti

- `tests/helpers/env.ts`, `tests/contract/get-habits.test.ts` (`createUser` senza controllo d'errore)
- `docs/registro-test.md`
