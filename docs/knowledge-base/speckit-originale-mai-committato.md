# KB: lo speckit originale non era mai stato committato

## Sintomo

Cercando lo speckit dell'app non c'era nessuna `.specify/` né `specs/` nel repo, eppure
`README.md`, `QA_CHECKLIST.md` e i commenti nel codice citano `specs/001-user-auth/…` fino a
`specs/007-…`, `research.md §N`, `tasks.md T0NN` e la constitution ("Principle II/IV/VI/VII").

## Causa radice

Le cartelle `.specify/` e `specs/` sono state usate per scrivere le feature 001–007, ma non sono
mai state aggiunte a git (non sono nemmeno in `.gitignore`: semplicemente non sono mai entrate in un
commit). La cartella di lavoro in cui vivevano non esiste più, quindi sono andate perse.

## Come l'abbiamo confermata

- `git log --all -- specs .specify` vuoto, anche sui branch remoti `legacy-backup` e `staging`.
- `find` su `~` e `/mnt/c/Users/Christian` (cartelle `001-user-auth`, `006-now-next-widget`,
  `legacy-reference`): nessun risultato.
- Nessuna traccia di `constitution.md` nelle sessioni di Claude Code del progetto.

## Risoluzione

1. `specify init --here --integration claude --script sh --force` (aggiunge solo `.specify/` e
   `.claude/skills/speckit-*`, non tocca il codice).
2. Constitution v1.0.0 ricostruita in `.specify/memory/constitution.md` **mantenendo la
   numerazione citata nel codice**: II, IV, VI, VII ricavati dalle citazioni esplicite; I, III, V
   ricavati dalle pratiche costanti del codice (RLS ovunque, test sul backend reale, commenti
   `ponytail:`). Il Sync Impact Report in testa al file spiega quali sono ricostruiti.
3. `git config obsidian.project Foxus`, così il vault non usa il nome della cartella (`repo`).

I riferimenti a `specs/00N-…` in README e QA_CHECKLIST restano: puntano a file che non esistono
più, ma descrivono ancora correttamente le scelte fatte.

## Lezione per il futuro

Le spec si committano insieme al codice che descrivono. Dopo ogni `/speckit-*` controllare con
`git status` che `specs/NNN-…` sia tracciato. La governance ora vieta di riusare i numeri dei
principi, perché il codice li cita.

## Riferimenti

- `.specify/memory/constitution.md`
- `README.md`, `QA_CHECKLIST.md`, `scripts/scan-secrets.js`, `src/lib/logging/logger.ts`
