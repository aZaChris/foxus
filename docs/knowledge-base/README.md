# Knowledge base

Problemi reali incontrati sviluppando Foxus: sintomo, causa, come l'abbiamo confermata,
soluzione. Ogni caso arriva in automatico nel vault Obsidian al commit successivo.

| Caso | In breve |
| --- | --- |
| [speckit-originale-mai-committato.md](speckit-originale-mai-committato.md) | README e codice citano `specs/001…007` e i Principi della constitution, ma lo speckit non era mai stato committato. Reinizializzato e constitution ricostruita mantenendo la numerazione. |
| [rinomina-cartella-e-repo-foxus.md](rinomina-cartella-e-repo-foxus.md) | Rinomina da FocusFlow a Foxus di cartella locale e repo GitHub: il codice era già rinominato; vanno spostate anche le cartelle di progetto di Claude Code. |
| [husky-scavalca-hook-globale.md](husky-scavalca-hook-globale.md) | Husky imposta `core.hooksPath` nel repo e scavalca l'hook globale: la sync col vault non partiva. Richiamata da `.husky/post-commit`. |
| [test-backend-chiave-service-role.md](test-backend-chiave-service-role.md) | 59/94 test: i contract/integration falliscono al login perché la service role key in `.env` non è valida e `createUser` fallisce in silenzio. |
| [notifica-lockscreen-non-compare.md](notifica-lockscreen-non-compare.md) | Notifica del lock screen invisibile: canale MIN, e Android congela l'importanza di un canale esistente. LOW + ID canale nuovo. |
| [scan-secrets-percorsi-con-parentesi.md](scan-secrets-percorsi-con-parentesi.md) | Il pre-commit si rompeva sui percorsi `app/(auth)/`: i nomi file passavano dalla shell. Ora `execFileSync`. |
| [scan-secrets-falso-positivo-anon-key.md](scan-secrets-falso-positivo-anon-key.md) | Il pre-commit bloccava la anon key pubblica in `eas.json`: ora i JWT su righe `EXPO_PUBLIC_*` sono ammessi, gli altri no. |
| [jest-expo-rompe-fetch-reale.md](jest-expo-rompe-fetch-reale.md) | Con `jest-expo` niente rete reale: integration e contract girano in ambiente `node`. |
| [supabase-free-tier-402.md](supabase-free-tier-402.md) | `config push` dà 402 sul piano gratuito: la scadenza della sessione per inattività (FR-005) non è applicata. |
| [supabase-limite-email-free-tier.md](supabase-limite-email-free-tier.md) | Limite delle email sul piano gratuito: i test usano `generateLink`, un solo invio reale. |
| [expo-go-non-basta.md](expo-go-non-basta.md) | Dai moduli nativi di 004 in poi serve una development build, Expo Go non basta. |
| [widget-task-handler-entry.md](widget-task-handler-entry.md) | Il task del widget gira senza UI: va registrato in `index.js`, fuori da React. |
| [typed-routes-non-rigenerate.md](typed-routes-non-rigenerate.md) | Errori di tipo su rotte nuove: i typed routes si rigenerano solo col dev server. |
