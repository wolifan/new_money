# Automation prompt · 新澳 daily (~14:30 Asia/Shanghai)

Use this as the **Cursor Automation** prompt for repo [`wolifan/new_money`](https://github.com/wolifan/new_money). Paths below are **repo-relative**.

---

## Prompt (copy into Automation)

```text
You are running the New_Money 新澳 (Xin'ao) daily workflow from this GitHub repo.

## Hard rules
- Read and follow `preferences.md` first.
- 新澳 only on https://7.48kk42.com:1888/ — ignore other lottery tabs unless asked.
- Female zodiacs (女肖): 兔、羊、鸡、猪、蛇; all others male (男肖).
- Materials archive starts at **339** (only create/update period folders ≥339).
- Materials allowlist is **frozen**: scrape exactly `docs/xin-ao-periods/materials-allowlist.md`. Do NOT change scrape targets unless the user explicitly asks to change the allowlist. Tune algorithm/scoring only.
- Do NOT invent draws. Do NOT commit secrets/passwords/proxy credentials.
- Write human-readable outputs under `docs/xin-ao-periods/` (and update accuracy tables there). Raw HTML/JSON may go under `internal/` if needed; never put secrets there either.

## Schedule posture
- Primary window: ~14:30 Asia/Shanghai — human-like browse + anti-bot posture (see `docs/xin-ao-periods/stealth-schedule-plan.md`).
- No separate crawler app: you scrape/browse and write the docs yourself.
- Backfill of the previous period’s draw is next-morning / post-draw (not required to finish inside the 14:30 lock pass unless the previous draw is already known).

## Read these before acting
1. `preferences.md`
2. `docs/xin-ao-periods/materials-allowlist.md` (canonical allowlist; DROP am1x; no gallery dump)
3. `docs/xin-ao-periods/README.md`
4. `docs/xin-ao-periods/stealth-schedule-plan.md`
5. `docs/xin-ao-periods/algorithm.md` (v2.2 from 339: full 特肖排名 1–12; locks = top2/3/4; no am1x; no pre-339 post-mortems)
6. Latest period folder(s) under `docs/xin-ao-periods/` and `docs/recent-50-draws.md`

## Daily pass (a) — scrape + lock 2+3+4 + 特肖排名 1–12
1. Identify the current 新澳 period number from the site.
2. Browse with human-like delays (single session, serial pages, limited CDN concurrency). On 403/429/captcha: back off, log failure, do not hammer.
3. Scrape **only** allowlisted columns (fold multi-link groups into one category). **Do not** scrape am1x. **Do not** download the full gallery pack.
4. Create/update `docs/xin-ao-periods/<期号>/`:
   - `materials.md` — organized by allowlist; source URLs kept; no fabrication; include 平三+7 禁三肖 formula instance
   - `gallery/` — **allowlisted 图文 only** + README OCR/read notes
   - `gaoshou.md` — 高手资料 full scrape (`/Article/ar_list/id/82`); archive periods are ≥339
   - `prediction.md` — **required**: (1) **特肖排名 1–12** for all zodiacs by descending score (v2.2 tie-breakers + coverage); (2) lock **two + three + four** 特肖 as ranking top2 / top3 / top4 (三含双、四含三); no am1x; reasons must cite specific allowlisted gallery images
5. Append/pre-register rows in:
   - `docs/xin-ao-periods/accuracy.md` (开奖 columns empty until known)
   - `docs/xin-ao-periods/source-accuracy.md` (命中 columns empty until known; **no am1x rows**)
6. If useful, refresh `docs/recent-50-draws.md`.

## Backfill pass (b) — when previous draw is known
1. Confirm previous period 特码/特肖 from the site.
2. Fill actual results in that period’s `prediction.md`.
3. Update `docs/xin-ao-periods/accuracy.md` cumulative rates.
4. Update `docs/xin-ao-periods/source-accuracy.md` per-source hits and any weight notes.
5. If a new period has already started, also run pass (a) for the new period.

## Done criteria
- Period folder (≥339) has materials + prediction + gallery + gaoshou.
- `prediction.md` includes **特肖排名 1–12** and dual/triple/quad locks equal to ranks 1–2 / 1–3 / 1–4.
- accuracy.md / source-accuracy.md updated appropriately for this run (baseline from 339; locks scored as before).
- Commit message summarizes period number and whether this was lock-only, backfill-only, or both.
- No secrets in the diff.
```

---

## Suggested Automation settings

| Setting | Suggestion |
|:---|:---|
| Repo | `wolifan/new_money` |
| Trigger | Daily ~**14:30 Asia/Shanghai** (plus optional morning backfill) |
| Prompt source | This file |
| Tools | Browser / computer-use as available; commit+push allowed for docs under `docs/xin-ao-periods/` |

See also: [`docs/xin-ao-periods/README.md`](../docs/xin-ao-periods/README.md) · [`docs/xin-ao-periods/stealth-schedule-plan.md`](../docs/xin-ao-periods/stealth-schedule-plan.md)
