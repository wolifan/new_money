# Project preferences

- Xin'ao (新澳) only for lottery scrapes on https://7.48kk42.com:1888/; ignore other tabs unless asked. (2026-12-01)
- Female zodiacs (女肖): 兔、羊、鸡、猪、蛇; all others are male (男肖). (2026-12-01)
- Keep each period's materials in its own folder under `docs/xin-ao-periods/{期号}/`; every period locks exactly **two + three + four** 特肖（三含双、四含三）; next day scrape again and backfill the previous period's draw for accuracy stats. (2026-12-03)
- **Materials allowlist** (canonical): `docs/xin-ao-periods/materials-allowlist.md`. Collect only listed columns; multi-link groups fold into one category. **DROP am1x entirely**. **DROP** non-allowlist gallery dumps — keep only allowlisted 图文解读 images. (2026-12-05)
- Prediction reasons must include **allowlisted 图库/彩图 evidence** every period: after gallery download + OCR/read, cite specific images (传真/挂牌/四不像/跑狗/跑马/看图找生肖/美女报码等) in `prediction.md` 简要理由; gallery supports the lock, does not by itself overturn text consensus unless user asks to re-lock. (2026-12-05)
- **Execution**: the 新澳 scrape → materials/gallery/gaoshou → 2+3+4 locks → accuracy / source-accuracy workflow is run by **AI agents in this Project** (user ask, Cloud Automations, or ~14:30 Asia/Shanghai when scheduled). GitHub mirror for Automations: https://github.com/wolifan/new_money.git. No separate crawler app required. (2026-12-03)
- **Prediction algorithm v2.1** (336 miss + 高手资料 + 四特肖 + **no am1x**): multi-source score; no whole-class 女肖回摆; AAA 一肖↔①码 → 三特肖（六肖/四不像内则优先双席）; ≥1 四不像出特肖进三特肖; **四特肖 = 三特肖 ∪ {v2.1 下一最高分肖}**; 平三+6 禁三肖软杀. Rubric: `docs/xin-ao-periods/algorithm.md`. (2026-12-05)
- **公式规律**：only **平三+6 禁三肖** (not +9). √ if 特肖 ∉ 禁三肖 set. Document in allowlist + algorithm. (2026-12-05)
- From period **337 onward**, scrape **高手资料** in full: menu `/Article/ar_list/id/82` — every list page + every detail (inline history); keep only period **≥337**; fold into scoring/re-lock. Do not backfill 高手资料 for periods before 337. (2026-12-03)
- **Per-source accuracy**: on each backfill, update `docs/xin-ao-periods/source-accuracy.md` with clear hit rules; use patterns to nudge v2.1 weights. Near-50 draws alone cannot score columns without that period's materials. **Do not pre-register am1x** from 339-reorg onward. (2026-12-05)
- **Daily scrape window**: target **~14:30 Asia/Shanghai** with human-like browse + anti-bot posture when a Project/AI schedule (or the user) triggers it; then the period workflow. Plan: `docs/xin-ao-periods/stealth-schedule-plan.md`. Backfill stays next-morning / post-draw, not tied to 14:30. (2026-12-03)
