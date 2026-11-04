# KB: `supabase config push` rifiutato con 402 sul piano gratuito

## Sintomo

`supabase config push` falliva con HTTP 402.

## Causa radice

Alcune impostazioni di `config.toml` sono riservate ai piani a pagamento: `[auth.sessions]
inactivity_timeout` e `[storage.vector]`.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: commenti `ponytail:` in `supabase/config.toml` e README. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

Impostazioni lasciate non attive, con un commento `ponytail:` accanto. Conseguenza: il requisito
FR-005 di 001 (sessione che scade dopo 30 giorni di inattività) **non è applicato lato server**
finché si resta sul piano gratuito. Dopo l'upgrade: `inactivity_timeout = "720h"`.

## Lezione per il futuro

Prima di contare su un'impostazione di Supabase hosted verificare che sia disponibile sul piano
in uso.

## Riferimenti

- `supabase/config.toml` (commenti `ponytail:`), `README.md` punto 4
