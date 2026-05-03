# Julia Lodge

Hotel/lodge booking web application built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Cursor Cloud specific instructions

### Services

| Service | Command | Port |
|---------|---------|------|
| Vite dev server | `npm run dev` | 5173 |

### Key commands

- **Dev server**: `npm run dev` (starts Vite on port 5173)
- **Lint**: `npm run lint` (ESLint)
- **Type check**: `npx tsc -b`
- **Build**: `npm run build` (TypeScript + Vite production build)

### Caveats

- Node.js is managed via nvm at `/home/ubuntu/.nvm`. Load it with: `export NVM_DIR="/home/ubuntu/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"`
- The project uses path aliases (`@/` → `./src/`) configured in both `tsconfig.app.json` and `vite.config.ts`.
- Supabase credentials are in `.env` (committed); they point to a cloud Supabase instance. The app works without a local Supabase instance for frontend development.
- The `package.json` uses `"type": "module"` — all config files use ESM syntax.
