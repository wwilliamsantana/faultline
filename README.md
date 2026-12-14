# Faultline

Learn to debug by investigating realistic software incidents.

## Local development

Use Node.js 24 and npm. Run `npm ci` from the repository root, then
`npm run dev` and open http://localhost:3000. No credentials are needed.

The current home page is a placeholder for verifying the App Router.

## Project documentation

- [Product requirements](docs/PRD.md) and [architecture](docs/ARCHITECTURE.md)
- [Execution security requirements](docs/SECURITY.md)
- [Backlog](docs/BACKLOG.md) and [current status](docs/STATUS.md)

## Verification

Run `npm run check` to run these steps in order:

- `npm run lint` checks ESLint rules with zero warnings allowed.
- `npm run typecheck` generates Next.js route types and checks strict TypeScript.
- `npm test` runs Vitest once.
- `npm run build` creates the production build.

After building, run `npm start` to serve the production build locally.
