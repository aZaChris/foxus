# KB: con jest-expo i test che chiamano Supabase reale non funzionano

## Sintomo

I test di integrazione contro Supabase fallivano sulle chiamate di rete pur essendo corretti.

## Causa radice

L'ambiente di `jest-expo` (React Native/jsdom) sostituisce `fetch` e non fa vere richieste di rete.

## Come l'abbiamo confermata

Caso ricostruito il 2026-11-04 da: commento `ponytail:` in `jest.config.js`. La diagnosi originale non è stata
registrata nel dettaglio.

## Risoluzione

`jest.config.js` divide i test in tre progetti: `unit` con `jest-expo`; `integration` e
`contract` con `testEnvironment: 'node'` e `babel-jest` + `babel-preset-expo`. Si lanciano in
serie (`--runInBand`) per evitare contese sul backend reale.

## Lezione per il futuro

I test che parlano con un backend reale vanno in ambiente `node`, non nel preset di React Native.

## Riferimenti

- `jest.config.js` (commento `ponytail:`), `package.json` (script `test`)
