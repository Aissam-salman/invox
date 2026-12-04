set dotenv-load

default:
  @just --list

db-up:
  docker compose up -d --wait db

db-down:
  docker compose down

build:
  echo "Building..."
  cargo build --release
  cd web && pnpm run build

test *args:
  cargo test {{args}}

check: build test
  cargo clippy --workspace --all-targets -- -D warnings
  cargo fmt --check
  cd web && pnpm run typecheck
  cd web && pnpm run lint
  cd web && pnpm run format:check
  @echo "All checks passed!"

clean:
  cargo clean

api:
  watchexec -r -w crates -w Cargo.toml -e rs,toml -- cargo run -p server

web:
  cd web && pnpm run dev

dev: db-up
  mprocs

