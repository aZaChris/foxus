# Knowledge base

Problemi reali incontrati sviluppando Foxus: sintomo, causa, come l'abbiamo confermata,
soluzione. Ogni caso arriva in automatico nel vault Obsidian al commit successivo.

| Caso | In breve |
| --- | --- |
| [speckit-originale-mai-committato.md](speckit-originale-mai-committato.md) | README e codice citano `specs/001…007` e i Principi della constitution, ma lo speckit non era mai stato committato. Reinizializzato e constitution ricostruita mantenendo la numerazione. |
| [rinomina-cartella-e-repo-foxus.md](rinomina-cartella-e-repo-foxus.md) | Rinomina da FocusFlow a Foxus di cartella locale e repo GitHub: il codice era già rinominato; vanno spostate anche le cartelle di progetto di Claude Code. |
| [husky-scavalca-hook-globale.md](husky-scavalca-hook-globale.md) | Husky imposta `core.hooksPath` nel repo e scavalca l'hook globale: la sync col vault non partiva. Richiamata da `.husky/post-commit`. |
| [test-backend-chiave-service-role.md](test-backend-chiave-service-role.md) | 59/94 test: i contract/integration falliscono al login perché la service role key in `.env` non è valida e `createUser` fallisce in silenzio. |
