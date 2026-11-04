<!--
Sync Impact Report
- Version change: template → 1.0.0 (reconstruction)
- Context: the original constitution (and specs/001–007) was never committed and is lost.
  Code, README and QA_CHECKLIST.md still cite it by number, so this version keeps the
  numbering those citations rely on.
- Principles II, IV, VI, VII: reconstructed from explicit citations in the code
  (subscription.tsx, useMoodEntries.ts, journal-process, logger.ts, scan-secrets.js).
- Principles I, III, V: their original titles are not cited anywhere; reconstructed
  from the practices the codebase consistently follows (RLS on every table, tests
  against the real backend, `ponytail:` simplicity comments).
- Added sections: Technology Constraints, Development Workflow, Governance.
- Templates: plan-template.md ✅ (generic "Constitution Check" gate, filled per plan),
  spec-template.md ✅ no change needed, tasks-template.md ✅ no change needed.
- Follow-up TODOs: none.
-->

# Foxus Constitution

## Core Principles

### I. User Data Ownership

Every table holding user data MUST enable row-level security, and its policies MUST
restrict rows to their owner (`auth.uid()`). The `service_role` key MUST NOT reach the
client: it is allowed only inside Edge Functions (server-side) and in tests.
Account deletion MUST remove the user's data (FK `on delete cascade`), not just the
auth record.

Rationale: the client talks to Supabase directly, so the database is the only
enforcement point for who can read what.

### II. Platform & Provider First

What the OS, the stores or an existing provider already does MUST NOT be rebuilt:
subscription management goes to the native store screen, entitlements to RevenueCat,
auth to Supabase Auth, background scheduling to the OS task APIs. A new dependency or
backend piece MUST be justified by a need the existing stack cannot cover.

Rationale: every rebuilt platform feature is extra code to keep correct for a
one-person team.

### III. Tests Against the Real Backend

Pure logic (derivations, state builders, content formatters) MUST have unit tests.
Database functions, RLS and Edge Functions MUST be covered by contract/integration tests
that run against the real linked Supabase project (`npm test`, `--runInBand`), not mocks.
What cannot run headlessly (purchases, widgets, lock screen, background delivery) MUST
be listed as manual steps in `QA_CHECKLIST.md`.

Rationale: mocks of RLS and Edge Functions pass even when the real policy is wrong.

### IV. Privacy by Default

Logs, analytics and errors MUST record event and outcome only, never user content
(mood/energy values, journal transcripts, audio). Raw audio MUST NOT be persisted:
it is proxied in memory and the local file deleted after upload. Features that send
user content to third parties (e.g. OpenAI) MUST require explicit opt-in consent.

Rationale: mood and journal data is sensitive health-adjacent data.

### V. Simplicity

Build the smallest version that satisfies the spec. No speculative abstractions,
configuration or dependencies. A deliberate shortcut with a known limit MUST carry a
`ponytail:` comment naming the limit and the upgrade path.

Rationale: simple code stays changeable; the comment keeps shortcuts from becoming
silent debt.

### VI. Observable Failures

Failures MUST be surfaced: shown to the user when they affect them, and logged through
`logEvent` (`src/lib/logging/logger.ts`) with outcome `failure`. Errors MUST NOT be
silently swallowed, including in background tasks (widget, lock screen refresh).

Rationale: background and headless code paths have no screen; an unlogged failure
there is invisible.

### VII. Secrets Stay Server-Side

Only publishable keys (`EXPO_PUBLIC_*`: Supabase anon key, RevenueCat public key) may
reach the client. Real secrets (OpenAI key, service role key) MUST live in Supabase
secrets or the local, git-ignored `.env`, never in committed files. The pre-commit
secret scan (`scripts/scan-secrets.js`) MUST NOT be bypassed.

Rationale: anything in the app bundle is public.

## Technology Constraints

- Expo (React Native) + TypeScript strict, expo-router file-based routing; dev builds
  (no Expo Go) since native modules are in use.
- Backend: hosted Supabase (Postgres, Auth, Edge Functions); schema changes only via
  numbered files in `supabase/migrations/`.
- Android is the current target platform; iOS must not be broken by design choices.
- Product name is **Foxus** everywhere (identifiers `foxus`, `com.azachris.foxus`).

## Development Workflow

- New features go through spec-kit: `/speckit-specify` → `/speckit-plan` →
  `/speckit-tasks` → `/speckit-implement`, in `specs/NNN-feature/`. Specs are committed
  with the code.
- Before committing: `npx tsc --noEmit`, `npm run lint`, `npm test`; the husky
  pre-commit hook runs the secret scan.
- Commit messages explain the *why*: they feed the project diary in the Obsidian vault.

## Governance

This constitution overrides other practices. Every plan's Constitution Check MUST verify
each principle; a violation is allowed only if justified in the plan's Complexity
Tracking table. Amendments are made with `/speckit-constitution` and versioned with
semver (MAJOR: principle removed or redefined; MINOR: principle or section added;
PATCH: wording). Principle numbers MUST NOT be reused, since code comments cite them.

**Version**: 1.0.0 | **Ratified**: 2026-07-01 | **Last Amended**: 2026-11-04
