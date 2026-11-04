# Feature Specification: Timeline sul lock screen Android

> [!note] Ricostruita a posteriori il 2026-11-04 da commit, README, QA_CHECKLIST, test e commenti nel codice. La spec originale (spec/plan/research/tasks) non è mai stata committata ed è persa; i riferimenti `FR-0NN` e `research.md §N` nel codice puntano a quella.

**Implementata:** 2026-09-29 su master, commit `ed02d79` (insieme al redesign) · **Stato:** codice completo, QA su device in sospeso

## Cosa fa

Notifica opzionale (toggle in Impostazioni) che mostra l'attività in corso e la prossima sul
lock screen, aggiornata in background anche se il widget non è sulla home.

## Decisioni

| Scelta | Perché |
| --- | --- |
| Notifica ongoing invece di un widget sul lock screen | Android non supporta widget di terze parti sul lock screen dalla 5.0 |
| `@notifee/react-native` | `expo-notifications` non è installato e non espone notifiche ongoing a bassa importanza visibili sul lock screen |
| Dati condivisi col widget tramite `src/features/widget/buildWidgetState.ts` | Una sola query e un solo calcolo ora/dopo per widget e notifica |
| `expo-background-task` + `expo-task-manager` (minimo 15 minuti) | L'aggiornamento del widget parte solo se un widget è sulla home |
| Contenuto testuale con barra ASCII, non un'immagine della timeline | Un'immagine richiede un render senza schermo in background: lavoro nativo molto più grande (vedi `ponytail:` in `content.ts`) |
| Stato del toggle in `expo-secure-store` | Già presente, inutile una libreria per un booleano |
| Canale con importanza LOW (non MIN) e ID canale nuovo | Con MIN la notifica non compariva; Android congela l'importanza di un canale già creato |

## Test automatici

- Unit: `tests/unit/lockscreen/content.test.ts` (testo mai vuoto per ogni stato, barra proporzionale al tempo trascorso, ora+dopo entrambi presenti).

## QA manuale

In sospeso: `QA_CHECKLIST.md` Parte E (attivazione, aggiornamento da solo, disattivazione).

## Nota

La PR #1 (branch `007-lockscreen-timeline`, 2026-09-17) contiene un'altra implementazione con
progetto Android nativo generato; è ancora aperta ma master ha già la feature da `ed02d79`.
