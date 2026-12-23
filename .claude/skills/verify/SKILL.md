---
name: verify
description: "Verify a change in the portfolio site before committing: ESLint, route typegen + TypeScript typecheck and the Vitest unit tests, the same gates as CI. Use before every commit and whenever asked to check that a change works."
---

Run from the repo root, in order; stop at the first failure.

1. `pnpm lint`
2. `pnpm typecheck` (runs `next typegen` then `tsc --noEmit`)
3. `pnpm test` (Vitest; includes the no-em-dash guard over source text)
4. Only for UI/content changes: `pnpm test:e2e` (builds the site, serves it on :3200 and runs Playwright with the installed Chrome; checks every page in all four locales for horizontal overflow and a share image).

If a step fails, fix the cause and rerun from that step, at most 3 rounds; still failing, stop and report to the owner with the output. Never weaken, skip or delete a test to get green; report a flaky test instead of silencing it.

Report the commands you ran and what each printed (pass/fail counts). Don't report success without them.
