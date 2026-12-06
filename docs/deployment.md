# Private deployment (administrator only)

Requires Node.js 22, an authorized Ubuntu account and Tailscale configured by the host owner. Do not run as root. The current server exposes read-only host telemetry to a single administrator, not member access. Do not deploy until the owner agrees to sharing host CPU/RAM information.

Run npm install and npm run build. Set BLIVET_ADMIN_TOKEN to a random secret of at least 32 characters (e.g. generated with openssl rand -hex 32); keep it out of Git and shell history. Optionally set BLIVET_DATA_PATH to the verified dedicated mount path. The API will not report storage unless that path is a mount point.

Start with node server/start.mjs. It listens only on 127.0.0.1:4321. Configure private HTTPS using Tailscale Serve (not Funnel), restrict tailnet access to authorized administrators, and use username admin and the configured secret. Never expose the HTTP listener directly to the internet. Check existing Serve configuration before changing it.

For local UI-only development use npm run dev; telemetry will remain disconnected. No formatting, mounting, shell execution, uploads or user management are implemented. Production service supervision and per-user authentication remain future work.
