# KB: husky scavalca l'hook git globale e il vault non si aggiorna

## Sintomo

Dopo il primo commit con `.specify/` la sezione `20 Progetti/Foxus` del vault Obsidian non era
stata creata. Nessun errore al commit.

## Causa radice

L'hook globale vive in `~/.config/git/hooks` (via `core.hooksPath` in `~/.gitconfig`). Husky,
con `npm install` (script `prepare`), imposta nel repo `core.hooksPath=.husky/_`: la config del
repo vince su quella globale, quindi git esegue solo gli hook di husky e il `post-commit` globale
non parte mai.

## Come l'abbiamo confermata

`git config --show-origin --get-all core.hooksPath` mostra due valori: `~/.gitconfig` →
`~/.config/git/hooks` e `.git/config` → `.husky/_`. Lanciando a mano
`python3 ~/.config/git/obsidian_sync.py` la sezione viene creata subito.

## Risoluzione

Aggiunto `.husky/post-commit`, che richiama `~/.config/git/obsidian_sync.py` se esiste (su
altre macchine non fa niente) ed esce sempre con 0, così un errore di sync non blocca il lavoro.

## Lezione per il futuro

In ogni repo spec-kit che usa husky (o un altro gestore di hook che imposta `core.hooksPath`)
l'hook globale va richiamato dall'hook locale. Dopo il primo commit, controllare che la cartella
del progetto sia comparsa nel vault.

## Riferimenti

- `.husky/post-commit`, `package.json` (`"prepare": "husky"`)
- `~/.config/git/hooks/post-commit`, `~/.config/git/obsidian_sync.py`
