# ADR 001 - Stack

Date: 2026-12-04
Status: accepted

## Context
Inbox is a local-first, keyboard-driven mail client with AI features.

**Speed is the top priority and overrides every other criterion.**
The flow must feel instant: no spinner, no loading state, no perceptible
delay between a keystroke and its result. When a choice trades speed for
convenience, speed wins.

The only accepted exception is AI: generating a summary or a draft on demand
may show a loading state (LLM first token: 300-1500 ms). Everything AI can do
ahead of time (triage, categories, summaries of new mail) is precomputed on
the server at reception, so it is already there when the user opens the mail.

Initial sync: the last 3 months are synced first, so the app is usable
quickly. Older mail is then backfilled in the background, newest first.
Until the backfill is done, opening or searching older mail may load from
the server: this is the second and last accepted loading state.

Hard constraints come from `docs/perf.md`: visible feedback under 100 ms,
no main-thread task over 16 ms. A network round-trip (5-600 ms) can never
sit on the path of a keystroke, so the UI must read and write local data only.
Network and AI work happen before (prefetch, precompute) or after
(background sync), never in between.
The server syncs with Gmail in the background, runs AI triage and must
serve several devices. A native macOS app (Tauri) is planned later.

## Decision
- **Server: Rust** (axum + tokio + sqlx).
  Predictable latency (no GC pauses), cheap long-running async tasks for sync
  and WebSockets, strong typing on Gmail/MIME data. `mail-core` is a plain
  library crate, reused as-is by the Tauri app.
- **Front: SolidJS** (Vite, Tailwind).
  Fine-grained reactivity: a signal change updates one DOM node, no virtual DOM
  diff. Archiving a row costs well under 1 ms of JS, which keeps us inside the
  16 ms budget without memoization tricks.
- **Local store: SQLite WASM on OPFS, inside a Web Worker.**
  The only data source the UI reads. Indexed queries in 0.1-1 ms, works offline,
  real SQL (joins, indexes, FTS). The worker also owns the pending-operations
  queue and the WebSocket, so the main thread never touches the network.
- **Server store: Postgres**, plus **Tantivy** for search.
  Server-side cache of mailboxes: new devices sync from us instead of replaying
  thousands of Gmail calls (quota: ~250 units/s/user). Stores what Gmail does
  not have: AI categories, summaries, stats.

## Consequences
- (+) Every interaction is a local read/write: instant UI, offline support.
- (+) No loading state anywhere except on-demand AI generation and
  not-yet-backfilled old mail.
- (+) First launch is usable after syncing 3 months, not the whole mailbox.
- (-) Background backfill must respect Gmail quotas and never slow down
  the sync of new mail: it runs with lower priority.
- (-) Prefetching and precomputing ahead of the user costs bandwidth,
  storage and Gmail quota, even for mail that is never opened.
- (+) One network layer (the worker) handles errors, retries and reconnects.
- (+) Shared Rust core between server and desktop app.
- (-) Rust: slower compile times and a steeper learning curve than Node/Go.
- (-) Solid: smaller ecosystem than React, fewer ready-made components.
- (-) Three copies of the data (Gmail, Postgres, SQLite): sync and conflict
  handling become the hardest part of the project.
- (-) OPFS + SQLite WASM: client-side schema migrations, browser storage quotas,
  and a cross-origin isolation setup to get the fastest VFS.
- (-) Postgres + Tantivy: two more services to run and back up.
