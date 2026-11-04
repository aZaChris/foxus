# KB: la scansione segreti pre-commit si rompe sui percorsi con parentesi

## Sintomo

Il hook pre-commit (`scripts/scan-secrets.js`) falliva con un errore di sintassi della shell
quando tra i file in stage c'erano `app/(auth)/…`, `app/(tabs)/…` o un asset con spazi nel nome.

## Causa radice

Lo script costruiva comandi `git` interpolando i percorsi in una stringa passata alla shell:
parentesi e spazi venivano interpretati dalla shell.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: messaggio del commit `478b49f` e commento nello script. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

`execFileSync('git', [...])` senza shell: i percorsi passano come argomenti e non vengono mai
interpretati. Tolto anche un pattern troppo largo su `SUPABASE_SERVICE_ROLE_KEY=` che bloccava il
segnaposto documentato in `.env.example` (il pattern sulla forma JWT basta per una chiave vera).

## Lezione per il futuro

Mai passare nomi di file a una shell: usare `execFile`/`spawn` con array di argomenti. Con
expo-router le parentesi nei percorsi sono normali.

## Riferimenti

- `scripts/scan-secrets.js`, commit `478b49f`
