# KB: rinominare cartella e repo da FocusFlow a Foxus

## Sintomo

Il prodotto si chiama Foxus dal 2026-09-18, ma la cartella locale era `~/focusflow/repo` e il
repo GitHub `aZaChris/focusflow`.

## Causa radice

Il rebrand del 2026-09-18 aveva rinominato solo il codice (`app.json`, `package.json`, scheme,
`supabase/config.toml`, stringhe UI); cartella e repo GitHub erano stati lasciati apposta perché
esterni o difficili da annullare.

## Come l'abbiamo confermata

`grep -rniI 'focus.\?flow'` nel repo (escluso `node_modules`): zero risultati. Il nome vecchio
restava solo nel percorso e nel remote.

## Risoluzione

1. `mv ~/focusflow ~/foxus` (il repo ora è `~/foxus/repo`).
2. Spostate anche le cartelle di Claude Code legate al percorso, altrimenti le memorie di progetto
   si perdono: `~/.claude/projects/-home-christian-focusflow-repo` → `-home-christian-foxus-repo`
   (e `-home-christian-focusflow` → `-home-christian-foxus`).
3. `gh repo rename foxus -R aZaChris/focusflow --yes` e
   `git remote set-url origin https://github.com/aZaChris/foxus.git`. GitHub reindirizza i
   vecchi URL.

Non toccati: `~/focusflow-site` (repo del sito, separato) e la vecchia copia in
`C:\Users\Christian\focusflow`.

## Lezione per il futuro

Claude Code associa memorie e sessioni al percorso assoluto della cartella: rinominando una
cartella di progetto va rinominata anche la sua cartella in `~/.claude/projects/`.

## Riferimenti

- `app.json`, `package.json`, `git remote -v`
