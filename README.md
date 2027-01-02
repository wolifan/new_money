# new_money · 新澳（Xin'ao）workflow

This repository is the **GitHub mirror** of the New_Money Project’s 新澳 workflow so **Cursor Automations** (and other AI agents) can run from repo-relative paths.

## What runs here

- **AI / Automations** execute the full 新澳 period workflow from this repo.
- **No separate crawler app** is required — agents browse/scrape with a human-like posture and write period docs under `docs/xin-ao-periods/`.
- **Daily window**: target **~14:30 Asia/Shanghai** for scrape + **特肖排名 1–12** + 2+3+4 locks (locks = ranking top2/3/4; see `docs/xin-ao-periods/stealth-schedule-plan.md`).
- **Backfill** (previous period draw → accuracy / source-accuracy) is next-morning / post-draw, not tied to 14:30.

Site: https://7.48kk42.com:1888/ · **新澳 only**.

## Hard rules (going forward)

- **Materials archive starts at 339** — keep only `docs/xin-ao-periods/{期号}/` for periods **≥339**.
- **Materials allowlist is frozen** — scrape exactly `docs/xin-ao-periods/materials-allowlist.md`. Do **not** change what is scraped unless the user explicitly asks to change the allowlist.
- **Algorithm only** — tune scoring / full 1–12 ranking / locks in `docs/xin-ao-periods/algorithm.md` (and related accuracy notes) without expanding or shrinking scrape targets.
- **Accuracy + algorithm baseline = 339** — `accuracy.md` / `source-accuracy.md` / `algorithm.md` restart at 339 (no pre-339 post-mortems); keep `docs/recent-50-draws.md`.
- **Automation git landing** — daily runs must push to `origin/main` (`git push origin HEAD:main`). Do not open a PR or leave the result only on a `cursor/*` branch. If the previous period is missing on `main`, recover it before locking the new period.

## Key paths

| Path | Role |
|:---|:---|
| [`preferences.md`](./preferences.md) | Project rules (zodiac sexes, frozen allowlist, algorithm pointers, schedule) |
| [`docs/xin-ao-periods/`](./docs/xin-ao-periods/) | Period workflow root |
| [`docs/xin-ao-periods/README.md`](./docs/xin-ao-periods/README.md) | Daily (a)/(b) steps |
| [`docs/xin-ao-periods/algorithm.md`](./docs/xin-ao-periods/algorithm.md) | Prediction algorithm v2.3 (from 339 archive; **特肖排名 1–12** + locks; tunable) |
| [`docs/xin-ao-periods/materials-allowlist.md`](./docs/xin-ao-periods/materials-allowlist.md) | **Frozen** scrape allowlist |
| [`docs/xin-ao-periods/accuracy.md`](./docs/xin-ao-periods/accuracy.md) | 双 / 三 / 四特肖 hit tables (from 339) |
| [`docs/xin-ao-periods/source-accuracy.md`](./docs/xin-ao-periods/source-accuracy.md) | Per-source hit tracking (from 339) |
| [`docs/xin-ao-periods/stealth-schedule-plan.md`](./docs/xin-ao-periods/stealth-schedule-plan.md) | ~14:30 human-like scrape plan |
| [`docs/xin-ao-periods/<期号≥339>/`](./docs/xin-ao-periods/) | `materials.md`, `prediction.md`, `gallery/`, `gaoshou.md` |
| [`docs/recent-50-draws.md`](./docs/recent-50-draws.md) | Recent draw history |
| [`automations/xin-ao-daily.md`](./automations/xin-ao-daily.md) | Cursor Automation prompt (repo-relative) |

## Period folders present

- `docs/xin-ao-periods/339/` — materials, prediction (locks + 排名), gallery, gaoshou
- `docs/xin-ao-periods/340/` — materials, prediction (locks + 排名 1–12), gallery, gaoshou

## Automations

Point a Cursor Automation at this repo and use the prompt in [`automations/xin-ao-daily.md`](./automations/xin-ao-daily.md). Schedule near **14:30 Asia/Shanghai** for the daily scrape+lock pass; use a separate morning trigger (or the same prompt’s backfill section) after the previous draw is known.

Do **not** commit secrets, passwords, or proxy credentials into this repository.
