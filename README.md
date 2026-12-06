# BLIVET NETWORK

**A self-hosted toolkit for collective digital autonomy.**

BLIVET NETWORK is an experimental, modular interface for shared storage, collective knowledge, self-hosted services and independently operated physical nodes.

## Goals

- Make shared infrastructure usable by collective members without requiring a terminal.
- Keep source code separate from personal files, credentials, and server configuration.
- Run locally first; connect to Ubuntu servers later via an authenticated API.
- Enable reuse by other collectives with their own independent data and installations.

## Architecture (proposed)

```text
apps/
  dashboard/    Astro + TypeScript web app (PWA later)
  api/          Authenticated server-side API (later)
infrastructure/
  docker/       Deployment definitions (later)
docs/
  architecture.md
```

GitHub stores **code only**. Never commit uploaded files, secret keys, Tailscale tokens, or real user records.

## Development roadmap

- **v0.1**: dashboard UI, offline/mock node inventory, no privileged operations
- **v0.2**: authenticated API for read-only health and storage metrics
- **v0.3**: file browser and safe uploads with path and quota validation
- **v0.4**: members, access roles, and audit logs
- **v0.5**: backup, monitoring, PWA installability and documentation

The dashboard is not a storage engine. Actual file access will be implemented using established, audited technologies. Backups must be on separate media.

## Start

Work on a feature branch, review the changes, and merge into `main` only after local testing.

See [architecture notes](docs/architecture.md).

## Status

Project scaffold / planning. No live server or storage is connected yet.
