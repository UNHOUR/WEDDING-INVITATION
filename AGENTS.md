# AGENTS.md

Guidance for AI agents working in this repository.

## Project status

**WEDDING-INVITATION** is a static wedding invitation site built with Vite (HTML + CSS).

| Command | Purpose |
|---------|---------|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at http://localhost:5173 |
| `pnpm build` | Production build to `dist/` |
| `pnpm preview` | Preview production build |

## Cursor Cloud specific instructions

### Services

| Service | Required | Notes |
|---------|----------|-------|
| Vite dev server | **Yes** | `pnpm dev` — port **5173** |
| Database | N/A | Not used |
| Docker | N/A | Not used |

### VM baseline (already available)

The cloud VM includes:

- **Git** — repository is cloned at `/workspace`
- **Node.js** v22 + **npm** + **pnpm**
- **Python** 3.12

Run `pnpm install` on VM startup (see update script).

### Lint / test / run

- **Run:** `pnpm dev` (binds `0.0.0.0:5173` when using `--host 0.0.0.0`)
- **Build:** `pnpm build`
- No linter or test suite configured yet.

### Gotchas

- `pnpm` may ignore `esbuild` postinstall scripts until approved; if Vite fails to start, run `pnpm approve-builds` and allow `esbuild`.
- The remote is `https://github.com/UNHOUR/WEDDING-INVITATION` on branch `main`.
