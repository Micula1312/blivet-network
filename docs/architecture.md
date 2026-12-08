# Architecture / v0.1

BLIVET NETWORK starts as an **unprivileged local dashboard**. All node, storage and service values are demonstration data, not live system readings.

## Boundaries

1. **Browser UI:** Astro static frontend, no access to the operating system.
2. **API (future):** explicit authenticated routes; authorize every operation on the server.
3. **Storage (future):** separately mounted filesystem; restrict paths to designated data root.
4. **Network (future):** Tailscale for private connectivity, independent application authorization.
5. **Operations (future):** scoped Linux service account, backups on external media, audit logs.

Never expose unrestricted shell commands, Docker socket, or entire filesystem to a web client. Avoid mounting the host root into an application container.

## Node model

A node is one independently administered machine with an identifier, status, accessible services, and optional storage volumes. A second node does **not** imply automatic replication; replication is a separate, carefully designed feature.

## Phase 1

Ship a usable responsive dashboard with clear demo indicators and documentation. No fabricated online status or disk usage.
