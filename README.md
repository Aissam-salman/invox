# INBOX

Client mail modern, handle your mail with shortcut and ia

## stack
- rust pour le backend
- solidJS frontend
- Postgres + Tantivy, SQlite WASM en local pour quasi 0 latence entre le click et l'action

## Prerequisites

| Tool | Version | Install (macOS) |
|------|---------|-----------------|
| Rust (rustup) | stable, >= 1.85 (edition 2024) | `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs \| sh` |
| Rust components | `clippy`, `rustfmt`, `rust-analyzer` | `rustup component add clippy rustfmt rust-analyzer` |
| sqlx-cli | 0.9+ | `cargo install sqlx-cli --no-default-features --features rustls,postgres` |
| Node.js | >= 22.12 | `brew install node` |
| pnpm | 10+ | `corepack enable pnpm` or `brew install pnpm` |
| Docker + Compose | Compose v2+ | Docker Desktop or OrbStack |
| just | any recent | `brew install just` |
| watchexec | 2+ | `brew install watchexec` |
| mprocs | any recent | `brew install mprocs` |

## Getting started

```sh
cp .env.example .env   # then edit the values if needed
(cd web && pnpm install)
just dev               # starts Postgres, the Rust API (auto-reload) and Vite
```

- Front: `http://localhost:$PORT_FRONTEND` (`/api` is proxied to the Rust server)
- `just` lists every recipe; run `just check` (format, lint, tests, typecheck)
  before committing.

