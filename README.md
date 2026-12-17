# invox

> 🚧 **Work in progress.** The project has just started and is not usable yet.

A mail client built for speed: driven from the keyboard, assisted by AI, with no perceptible delay between an action and its result.

## Goal

Mail clients make you wait: for the list to refresh, for a message to open, for an archive to go through. invox aims to remove that wait.

- **Instant**: the interface reads from a local database and updates first, then syncs with the server. Target: archiving a mail in under 16 ms, opening a thread in under 50 ms.
- **Keyboard first**: read, archive, reply and search without touching the mouse.
- **Works offline**: actions are queued locally and sent when the connection comes back.
- **AI where it helps**: to handle mail faster, running on the server rather than in the browser.

## Planned stack

Rust, SolidJS, PostgreSQL, Tantivy for search, and SQLite (WASM) in the browser.

Development setup: [docs/setup.md](docs/setup.md)
