# AGENTS.md

Guidance for AI agents working in this repository.

## Project status

**WEDDING-INVITATION** is a greenfield repository. As of the initial commit, it contains only `README.md` with the project title. There is no application source, dependency manifest, build configuration, or test suite yet.

When application code is added, re-scan the repo for `package.json`, `docker-compose.yml`, `Makefile`, or other tooling and update this file with concrete run/test instructions.

## Cursor Cloud specific instructions

### Services

| Service | Required | Notes |
|---------|----------|-------|
| Application / dev server | N/A | No app code exists yet |
| Database | N/A | Not configured |
| Docker | N/A | Not used by this repo currently |

### VM baseline (already available)

The cloud VM includes:

- **Git** — repository is cloned at `/workspace`
- **Node.js** v22 + **npm** + **pnpm**
- **Python** 3.12

No dependency installation is required until a manifest (e.g. `package.json`, `requirements.txt`) is added to the repo.

### Update script

The VM startup update script is a no-op (`true`) because there are no project dependencies to refresh. Once dependencies exist, replace it with the appropriate install command (e.g. `pnpm install`, `pip install -r requirements.txt`).

### Lint / test / run

Not applicable until application code and tooling are added. After scaffolding:

1. Check `README.md` and any `package.json` / `Makefile` scripts for canonical commands.
2. Document the dev server port and any required environment variables here.
3. Run lint and tests before marking work complete.

### Gotchas

- Do not assume a framework (React, Next.js, etc.) until manifests and source files are present.
- The remote is `https://github.com/UNHOUR/WEDDING-INVITATION` on branch `main`.
