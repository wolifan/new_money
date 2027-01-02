# 新澳每日拟人抓取 · 正式计划（~14:30 Asia/Shanghai）

- 状态：**计划文档**（由 **本 Project 的 AI Agent** 执行抓取 / 锁定 / 回填；不依赖站外爬虫应用）
- 站点：https://7.48kk42.com:1888/ · **仅新澳**
- 时区：全部日程按 **Asia/Shanghai**
- 产物：本 Project `docs/xin-ao-periods/<期号>/`（materials / gallery / gaoshou / prediction）+ `accuracy.md` / `source-accuracy.md`
- 触发：Project/Cloud **定时约 14:30**、用户口头「开抓」、或 Agent 补跑——**不是** Gitee/Windows 独立调度器
- 相关：[`README.md`](./README.md) · [`algorithm.md`](./algorithm.md) · [`source-accuracy.md`](./source-accuracy.md) · [`../../preferences.md`](../../preferences.md)

---

## 1. 目标

1. 每个日历日目标窗口 **~14:30 Asia/Shanghai**（或用户当场要求）由 AI Agent 启动一轮「拟人浏览」抓取：按 [`materials-allowlist.md`](./materials-allowlist.md) 的首页心水、专栏折叠类、挂牌/传真/跑马/跑狗等白名单图文、高手资料（`/Article/ar_list/id/82`，仅 **≥337**）等——**不抓 am1x、不整包图库**。  
2. 抓取姿态：按 **Playwright 级拟人浏览** 作为 Agent 操作指引（真实点击路径、随机停顿、限速、单会话、遇阻退避）；**不宣称**可绕过一切风控或验证码。  
3. 抓取完成后，在本 Project 内直接完成期次工作流：  
   - 写 / 更新 `materials.md`、`gallery/`（+ README 读图）、`gaoshou.md`（≥337）  
   - 按 v2.3 写出 **特肖排名 1–12** 并锁定 **双 + 三 + 四**（= top2/3/4）→ `prediction.md`  
   - 在 `accuracy.md` / `source-accuracy.md` **预登记**当期行（开奖列空）  
4. **开奖回填**不绑在 14:30：见 §3（次日早晨、开奖确认后，或用户要求时由 Agent 执行）。

---

## 2. 技术方案（Approach · Agent 操作指引）

### 2.1 浏览方式

| 项 | 约定 |
|:---|:---|
| 执行者 | **Cursor / Cloud AI Agent**（本 Project） |
| 工具 | 浏览器自动化（Playwright/内置 computer use 等，以环境可用者为准）或受控 HTTP；优先「像人点页面」 |
| 交互 | 顶栏/绿格导航 → 新澳 Tab → 白名单栏目 → 详情 → **仅白名单图文** CDN → 高手资料全列表再进详情 |
| 禁止默认 | 无间隔狂扫、无意义超高并发打满 CDN/列表 |

### 2.2 拟人与限速

- 操作间随机延迟（建议：页面 0.8–3.5s，点击后等网络 1–5s，翻页额外 jitter）。  
- **单会话**：同一日一轮共用一个浏览上下文；不并行多开同一站点。  
- 列表/详情：**串行**；图库 CDN 小并发（≤2–3），失败有上限重试。  
- User-Agent / viewport 保持常见桌面配置；不每请求随机到离奇值。

### 2.3 反爬 / 失败姿态（诚实边界）

- 检测：HTTP 403/429、空白壳页、验证码、广告黑洞跳转。  
- 动作：**退避**后有限次重试；仍失败则记录到 `internal/` 并停止该源，不循环撞墙。  
- 验证码：不自动打码；记日志，等用户指示或下一窗口再试。  
- 明确：拟人只**降低**机器人指纹与突发流量，不保证零封禁。

### 2.4 产出落盘

- 原始 HTML/JSON → `internal/xin-ao-<期号>/` 或 `internal/xin-ao-periods/<期号>/`  
- 人读归档 → `docs/xin-ao-periods/<期号>/`  
- 密钥/代理凭证 **永不**写入本 Project 文档  

---

## 3. 日程（Schedule）

| 窗口（Asia/Shanghai） | 做什么 | 不做 |
|:---|:---|:---|
| **~14:30**（Project/AI 定时或用户触发） | Agent 拟人抓取当期；刷新 materials/gallery/gaoshou；**锁定** 2+3+4；accuracy / source-accuracy **预登记**；提交后推到 `origin/main` 并核对 | 不强制回填上期（除非开奖已出且本轮顺带确认）；禁止只开 PR 或只留侧分支 |
| **开奖后 / 次日上午**（定时或用户触发） | Agent 确认上期特码；回填 `prediction.md`；更新 `accuracy.md` + `source-accuracy.md`；若已换期再跑 (a) | 不改口已锁定的上期双/三/四席；结果必须进 `origin/main`，禁止只开 PR |
| 失败补偿 | 退避重试；仍失败写 internal 备注并告知用户 | 无监督狂重试 |

开奖常晚于 14:30 → **14:30 ≈ 锁定期料**；**回填 ≈ 次日 / 开奖确认**。

---

## 4. 与现有工作流的衔接（Integration）

```
Project/AI 触发（~14:30 或用户要求）
        ↓
Agent 拟人抓取新澳
        ↓
写入 docs/xin-ao-periods/<qi>/ + internal raw
        ↓
README (a)：materials + gallery + gaoshou + prediction(2+3+4)
        ↓
accuracy / source-accuracy 预登记
        ↓
次日/开奖后 Agent 回填 ← README (b)
```

- 工作流正文：[`README.md`](./README.md)  
- 偏好：[`../../preferences.md`](../../preferences.md)  
- 计分：[`algorithm.md`](./algorithm.md) · [`source-accuracy.md`](./source-accuracy.md)  
- **不再**把抓取/调度外包给 Gitee `new_money`、Windows 任务计划或独立 app；那些若用户自用，与本 Project 工作流无关。

---

## 5. 风险、限制与待决事项

### 5.1 风险 / 限制

- 站点改版、广告跳转、CDN 限流 → 局部失败可跳过并记日志。  
- Cloud Agent 出口 IP 与家宽不同，封禁策略可能不一致。  
- 14:30 若资料未更新完，可能半新半旧 → materials 头必须写抓取时间，允许同日补抓。  
- Cloud 定时是否精确到 14:30 取决于平台调度能力；不准时则用户口头触发补跑。

### 5.2 开放决策

| # | 问题 | 选项 |
|:---:|:---|:---|
| A | **准时触发** | (1) Project/Cloud 定时 ~14:30 (2) 仅用户每天叫 Agent (3) 二者并用 |
| B | **代理** | 默认不用；若云侧被封再议（凭证不进 docs） |
| C | **有头调试** | 需要时用 computer-use 有头；常态 headless/工具链默认即可 |
| D | **14:30 轻回填** | 默认否；KJ 已公布上期时可可选顺带确认 |

推荐默认：**AI 在本 Project 执行**；定时能接则接 14:30，否则用户一句话开跑。

---

## 6. 验收清单（Agent 执行对照）

- [ ] ~14:30 或用户触发能跑完一轮抓取  
- [ ] 覆盖：首页新澳白名单 → 专栏折叠类 → 白名单图文 → 高手资料（≥337）；确认无 am1x / 无图库整包  
- [ ] 延迟与单会话限速；403/验证码时退避并记录  
- [ ] 产物写入 `docs/xin-ao-periods/<期号>/`（+ internal raw）  
- [ ] 锁定 2+3+4 与 accuracy、source-accuracy 预登记  
- [ ] 回填窗口与抓取窗口分离，source-accuracy 随回填更新  

---

## 7. 修订记录

| 日期（Asia/Shanghai） | 变更 |
|:---|:---|
| 2026-12-03 | 初稿（曾写 Gitee/Windows 分工） |
| 2026-12-03 | **改写**：执行主体改为本 Project AI Agent；去掉站外爬虫/调度依赖 |
| 2026-12-05 | 对齐资料白名单：不抓 am1x；图库仅白名单图文 |
