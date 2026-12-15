# Faultline

Learn to debug by investigating realistic software incidents.

## Local development

Use Node.js 24 and npm. Run `npm ci` from the repository root, then
`npm run dev` and open http://localhost:3000. No credentials are needed.

In a second terminal run `npm run runner`. Open the first incident from
http://localhost:3000. The local runner uses a separate origin on
127.0.0.1:4317. Restart it after changing the worker. Hosted execution requires two explicitly configured HTTPS origins.

## Project documentation

- [Vercel setup and verification](docs/VERCEL.md)

- [Product requirements](docs/PRD.md) and [architecture](docs/ARCHITECTURE.md)
- [Execution security requirements](docs/SECURITY.md)
- [Backlog](docs/BACKLOG.md) and [current status](docs/STATUS.md)
- [Challenge authoring](docs/CHALLENGE_GUIDE.md) and [design system](docs/DESIGN_SYSTEM.md)

## Verification

Run `npm run check` to run these steps in order:

- `npm run lint` checks ESLint rules with zero warnings allowed.
- `npm run typecheck` generates Next.js route types and checks strict TypeScript.
- `npm test` runs Vitest once.
- `npm run build` creates the production build.

After building, run `npm start` to serve the production build locally.
Alternatively stop both local servers and run `npm run test:e2e` after building.
Playwright starts both services for the test. Use Edge on Windows or install
Playwright Chromium elsewhere. Run `npm run test:isolation` for the VM probes.
