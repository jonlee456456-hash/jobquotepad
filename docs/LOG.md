# Operations log

Read this first in any new session. Newest entries on top.

## Capabilities (audited 2026-11-28)

| Can do here | Cannot do without you |
|---|---|
| Write/test code, run Node, Git, Python | Create accounts (GitHub, Lemon Squeezy, analytics) |
| Real-browser testing (Playwright) | Accept terms, verify identity, set up payouts |
| Web research | Post on Reddit/social, send email |
| Publish private claude.ai artifacts | Spend money (budget $0) |
| Write GitHub Actions that run 24/7 once pushed | Push to GitHub (no `gh` CLI, no login on this PC) |

Secrets: none exist yet. When they do, they live only in GitHub repo secrets or the payment
provider's dashboard — never in this repo, never in logs. This file lists *where* a secret is, never its value.

| Secret | Where it lives |
|---|---|
| (none yet) | |

## Live

- Site: https://jonlee456456-hash.github.io/jobquotepad/ (live 2026-11-29, all 9 URLs 200, tested in browser)
- Repo: https://github.com/jonlee456456-hash/jobquotepad — push to `main` deploys; `monitor` checks every 6h.

## Checks

- 2026-11-29 — Site up (pages 200). Couldn't read Search Console, Gumroad or Cloudflare: app browser signed out of all three. Under 1 day since launch.
- 2026-12-01 — Site up. GitHub `monitor`: 12 runs, 0 failures. `deploy`: last run success (2 early failures were before Pages was switched on). Dashboards still signed out in app browser — numbers not read.

## Decisions

- 2026-11-28 — Picked quote tool (scorecard in PLAN.md). Fallback: spreadsheet templates.
- 2026-11-28 — Static site, no backend, no database: $0 and nothing to break or secure.
- 2026-11-29 — Pro validated by Gumroad waitlist (no charge, no refund promise, no payout account needed). Build Pro only after ≥10 signups.
- 2026-11-28 — No agent swarm or dashboard until there is real traffic/sales data to act on.

## Experiments

| ID | Hypothesis | Metric | Start | Result |
|---|---|---|---|---|
| E1 | Trades want Pro enough to leave an email | waitlist signups ÷ tool visits ≥ 2% over 30 days (kill/pivot if < 0.5%) | 2026-11-29 | running |
| E2 | Trade-specific landing pages pull search traffic | organic visits to /plumbing etc. after 60 days | at launch | pending |

## Next steps

1. ~~Owner: GitHub account, repo, Pages~~ — done 2026-11-29.
2. ~~Pro validation~~ — done 2026-11-29 as a Gumroad **waitlist** (draft product "Job Quote Pad Pro", $19, gumroad.com/products/nweizu, not published, no payout account yet). Form on /pro.html — owner test signup worked 2026-11-29 (that 1 signup is the owner; exclude it from E1). Signups: Gumroad → Audience/Followers. To sell later: owner connects payout, Claude builds Pro + uploads it, then publish.
3. ~~Owner: Cloudflare Web Analytics~~ — done 2026-11-29 (token in site/config.js; public value, not a secret). First 2-3 visits on 2026-11-29 are Claude's tests.
4. Marketing: AlternativeTo listing submitted 2026-11-29 (https://alternativeto.net/software/job-quote-pad/, awaiting review). r/Handyman bans ads. Google Search Console set up 2026-11-29 (HTML-file verification: site/google9d0aee2df5bab2e8.html — never delete it), sitemap submitted; status "Couldn't fetch" right after submit, recheck in 2 days. Next: r/SideProject.
5. Claude (next session): read analytics + sales, update ledger and experiments, decide build/kill.
