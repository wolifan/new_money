# 新澳按期资料与双 / 三 / 四特肖工作流

父目录：`docs/xin-ao-periods/`  
每期一个子文件夹，以**期号**命名（例：`337/`）。

站点：https://7.48kk42.com:1888/ · **仅新澳**  
女肖＝兔羊鸡猪蛇；其余男肖。

**执行**：本工作流由 **本 Project 的 AI Agent** 完成（用户要求、Cloud 定时、或约 **14:30 Asia/Shanghai**）。  
**资料白名单**：[`materials-allowlist.md`](./materials-allowlist.md)（**无 am1x**；图库非整包）  
**拟人抓取计划**：[`stealth-schedule-plan.md`](./stealth-schedule-plan.md)

---

## 每日两步

### (a) 当日：抓料 + 锁定双 / 三 / 四特肖

1. Agent 按 [`materials-allowlist.md`](./materials-allowlist.md) 抓取站点最新「新澳」当期资料（首页白名单栏目、专栏折叠类、白名单图文、高手资料等）——**不抓 am1x、不整包图库**——目标窗口 **~14:30 Asia/Shanghai**，见 [`stealth-schedule-plan.md`](./stealth-schedule-plan.md)。  
2. 新建 / 更新 `docs/xin-ao-periods/<期号>/`：  
   - `materials.md` — 资料汇编（按白名单分节；保留来源 URL；不编造）  
   - `gallery/` — **仅白名单图文** + README 读图  
   - `gaoshou.md` — 高手资料（≥337）  
   - `prediction.md` — **并行锁定** 2 + 3 + 4 特肖（三含双、四含三）  
   - 计分按 [`algorithm.md`](./algorithm.md) v2.1（无 am1x）；理由必引白名单图库  
3. 在 [`accuracy.md`](./accuracy.md) 追加双/三/四特肖行（开奖列空）  
4. 在 [`source-accuracy.md`](./source-accuracy.md) **预登记**该期各栏目预测摘要（命中列空；**不再登记 am1x**）

### (b) 次日：再抓 + 回填上期开码

1. Agent 确认上一期特码/特肖。  
2. 回填 `prediction.md` 实际结果（双/三/四命中数）。  
3. 更新 [`accuracy.md`](./accuracy.md) 三张表 + 累计率。  
4. **更新 [`source-accuracy.md`](./source-accuracy.md)**：按栏目规则填命中、刷新累计、必要时改「规律 / 算法建议」。  
5. 若已是新一期，同时执行 (a)。

---

## 目录约定

```
docs/xin-ao-periods/
  README.md
  materials-allowlist.md    ← 资料白名单（canonical）
  stealth-schedule-plan.md  ← ~14:30 拟人抓取计划（AI 执行）
  accuracy.md               ← 双 + 三 + 四特肖
  source-accuracy.md        ← 栏目/来源命中
  algorithm.md
  <期号>/
    materials.md
    prediction.md
    gaoshou.md              ← ≥337
    gallery/                ← 仅白名单图文
```

## 现有期次

- [`335/`](./335/) — 双马/鸡 · 三马/鸡/龙 · 开鸡（双/三=1）；栏目命中已入 source-accuracy  
- [`336/`](./336/) — 双牛/猴 · 三牛/猴/龙 · 开蛇（双/三=0）；栏目命中已入 source-accuracy  
- [`337/`](./337/) — 双虎/兔 · 三虎/兔/狗 · 四虎/兔/狗/猪 · 开**蛇02**（双/三/四=0）；栏目命中已入 source-accuracy  
- [`338/`](./338/) — 双马/龙 · 三马/龙/猴 · 四马/龙/猴/鼠 · 开**牛42**（双/三/四=0）；栏目命中已入 source-accuracy  
- [`339/`](./339/) — 白名单重归后锁 双兔/猪 · 三兔/猪/鼠 · 四兔/猪/鼠/龙（无 am1x）；开码待回填  

算法：[`algorithm.md`](./algorithm.md) · 白名单：[`materials-allowlist.md`](./materials-allowlist.md) · 栏目统计：[`source-accuracy.md`](./source-accuracy.md)  
抓取日程：[`stealth-schedule-plan.md`](./stealth-schedule-plan.md)  
历史开奖：[`../recent-50-draws.md`](../recent-50-draws.md)（**不能**单独支撑栏目命中）
