# KB: la scansione segreti blocca la anon key pubblica in eas.json

## Sintomo

Dopo aver messo `EXPO_PUBLIC_SUPABASE_ANON_KEY` nei profili di `eas.json`, il pre-commit
bloccava il commit segnalando un JWT (possibile service role key).

## Causa radice

Lo script cercava la forma JWT in tutto il file. La anon key di Supabase è anch'essa un JWT, ma è
pubblica per design (finisce comunque nell'app). Lo script non distingueva le due chiavi.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: messaggio del commit `ed02d79` e commento nello script. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

Il pattern JWT ora si controlla **riga per riga**: un JWT su una riga con chiave `EXPO_PUBLIC_*`
è ammesso, su qualunque altra riga (per esempio una vera `SUPABASE_SERVICE_ROLE_KEY`) blocca
ancora il commit.

## Lezione per il futuro

Il prefisso `EXPO_PUBLIC_` è il confine: tutto ciò che lo porta è pubblico (Principio VII), tutto
il resto no. Non indebolire mai il controllo sugli altri JWT.

## Riferimenti

- `scripts/scan-secrets.js`, `eas.json`, commit `ed02d79`
