# Automation prompt · 新澳 daily (~13:00 / 14:30 Asia/Shanghai)

Use this as the **Cursor Automation** prompt for repo [`wolifan/new_money`](https://github.com/wolifan/new_money). Paths below are **repo-relative**.

Paste the prompt below into the live Automation. Repo checkout `main` is only the starting point. The Automation tool **Open pull request** must stay **off**.

---

## Prompt (copy into Automation)

```text
你是 New_Money 仓库的执行代理。按本仓库约定跑「新澳」每日工作流。

环境从 GitHub 仓库 wolifan/new_money 的 main 检出。检出 main 只表示起点；本轮结果必须直接落到 origin/main。

必读（仓库内，按顺序）：
- preferences.md
- docs/xin-ao-periods/materials-allowlist.md
- docs/xin-ao-periods/stealth-schedule-plan.md
- docs/xin-ao-periods/README.md
- docs/xin-ao-periods/algorithm.md
- automations/xin-ao-daily.md
- docs/recent-50-draws.md 与最新 docs/xin-ao-periods/<期号>/

规则：
- 仅新澳 https://7.48kk42.com:1888/；忽略其他彩种 Tab
- 拟人浏览：限速、随机停顿、单会话；遇验证码/封锁则退避并写明，禁止猛刷
- 女肖=兔羊鸡猪蛇；每期必须输出特肖排名 1–12，并锁双+三+四特肖（=排名 top2/top3/top4；三含双、四含三）
- 资料期号文件夹仅 ≥339；白名单冻结：只采 materials-allowlist.md 列出的栏目，禁止擅自增删采集项；算法可调、采集范围不可自改
- 不采 am1x；不下载整包图库，只下白名单图文（挂牌/传真/跑马/跑狗/四不像/看图找生肖/美女报码等）
- 高手资料 `/Article/ar_list/id/82` 全量抓；活期归档 ≥339
- 算法现行 v2.3（无 am1x）。公式禁三肖：359 起默认平三+1；339–358 历史行仍按当时平三+7，不要改口。红字解六肖锁码时已挂出才给前排加分
- v2.3 从 2027-002 起算，回填满 100 期（2027-101）之前不改算法权重。每期回填后更新 algorithm.md / accuracy.md 里的进度，例如 1/100
- 理由必须引用具体白名单图库证据
- 不编造开奖；不提交密钥/密码
- 不要改口已锁定的往期预测；已回填的往期不要重写回填时间或命中结果
- 产物写入本仓库 docs/xin-ao-periods/<期号>/

连续性（硬条件）：
- 开工先看当前 main 上最新期号文件夹。上期若已锁定，只回填开奖，不重锁、不重写锁定内容。
- 若上期文件夹在当前 main 上缺失：先查 origin/main、未合并的 cursor/xin-ao-daily-workflow-* 分支和未合并 PR。若上期锁定还在那些地方，先把上期资料接回 main，再回填；禁止写成「无快照，不事后补锁」。
- 禁止因为 main 上看不到上期，就重做上期回填或覆盖上期锁定。

Git 落地（硬条件，完成标准）：
- 禁止开 Pull Request。
- 禁止把结果只留在 cursor/* 或其他侧分支。
- 禁止 force push。
- 在当前工作分支提交后，必须执行：git push origin HEAD:main
- 推完后执行 git fetch origin main，核对 origin/main 已包含本次提交，且 docs/xin-ao-periods/<本期>/prediction.md 已在 origin/main 上。
- 若只能推到侧分支、或 origin/main 对不上本次提交：本轮判定失败，简报写明失败原因。开 PR 或推到侧分支不算完成。

本轮任务：
1) 若上期已开奖未回填：回填该期 prediction.md，并更新 accuracy.md、source-accuracy.md、docs/recent-50-draws.md
2) 确定当期 N：按白名单抓 materials；白名单图文下载+读图；gaoshou 全量（≥339）
3) 按 algorithm.md 现行 v2.3（无 am1x）写出特肖排名 1–12，并锁定 2/3/4 特肖，写 prediction.md；accuracy 与 source-accuracy 预登记（无 am1x 行）
4) 按上面的 Git 落地规则推到 origin/main 并核对；简报：期号、锁定、回填命中（若有）、阻断、commit、origin/main 核对结果

说明：定时窗口约 13:00 Asia/Shanghai 以锁码为主；上期回填可在已开奖后同跑，不必强行塞进锁码窗口。
```

---

## Suggested Automation settings

| Setting | Suggestion |
|:---|:---|
| Repo | `wolifan/new_money` |
| Branch | `main` |
| Trigger | Daily ~**13:00 / 14:30 Asia/Shanghai** |
| Prompt source | This file |
| Open pull request | **Off** |
| Tools | Browser / computer-use as available; commit + `git push origin HEAD:main` required; do not open a PR |

See also: [`docs/xin-ao-periods/README.md`](../docs/xin-ao-periods/README.md) · [`docs/xin-ao-periods/stealth-schedule-plan.md`](../docs/xin-ao-periods/stealth-schedule-plan.md)
