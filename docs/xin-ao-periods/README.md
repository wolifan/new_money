# 新澳按期资料与双 / 三 / 四特肖工作流

父目录：`docs/xin-ao-periods/`  
每期一个子文件夹，以**期号**命名（例：`339/`）。

站点：https://7.48kk42.com:1888/ · **仅新澳**  
女肖＝兔羊鸡猪蛇；其余男肖。

**执行**：本工作流由 **本 Project 的 AI Agent** 完成（用户要求、Cloud 定时、或约 **14:30 Asia/Shanghai**）。  
**资料白名单**（**冻结**）：[`materials-allowlist.md`](./materials-allowlist.md)（**无 am1x**；图库非整包）——抓取范围勿改，除非用户明确要求改白名单；日常只改 [`algorithm.md`](./algorithm.md) 计分。  
**拟人抓取计划**：[`stealth-schedule-plan.md`](./stealth-schedule-plan.md)

---

## 每日两步

### (a) 当日：抓料 + 特肖排名 1–12 + 锁定双 / 三 / 四特肖

1. Agent 按 [`materials-allowlist.md`](./materials-allowlist.md) 抓取站点最新「新澳」当期资料（首页白名单栏目、专栏折叠类、白名单图文、高手资料等）——**不抓 am1x、不整包图库、不改白名单**——目标窗口 **~14:30 Asia/Shanghai**，见 [`stealth-schedule-plan.md`](./stealth-schedule-plan.md)。  
2. 新建 / 更新 `docs/xin-ao-periods/<期号>/`（仅 **≥339**）：  
   - `materials.md` — 资料汇编（按白名单分节；保留来源 URL；不编造）  
   - `gallery/` — **仅白名单图文** + README 读图  
   - `gaoshou.md` — 高手资料（活期 ≥339）  
   - `prediction.md` — **必含特肖排名 1–12**（12 肖按分降序；覆盖后定序）+ **并行锁定** 2 + 3 + 4 特肖（= 排名 top2 / top3 / top4；三含双、四含三）  
   - 计分按 [`algorithm.md`](./algorithm.md) v2.2（无 am1x）；理由必引白名单图库  
3. 在 [`accuracy.md`](./accuracy.md) 追加双/三/四特肖行（开奖列空；全排名不另计命中，可选备注开奖名次）  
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
  materials-allowlist.md    ← 资料白名单（canonical · 冻结）
  stealth-schedule-plan.md  ← ~14:30 拟人抓取计划（AI 执行）
  accuracy.md               ← 双 + 三 + 四特肖（起点 339）
  source-accuracy.md        ← 栏目/来源命中（起点 339）
  algorithm.md              ← 可调计分；勿顺手改白名单
  <期号≥339>/
    materials.md
    prediction.md
    gaoshou.md
    gallery/                ← 仅白名单图文
```

## 现有期次

- **资料 / 算法 / 命中起点：339**（pre-339 期文件夹、dumps、算法复盘已删）
- [`339/`](./339/) — 锁 双兔/猪 · 三兔/猪/鼠 · 四兔/猪/鼠/龙 + 排名 1–12；开 **蛇14**（排名第 12），双/三/四均 0（未改口）
- [`340/`](./340/) — 锁 双牛/猪 · 三牛/猪/狗 · 四牛/猪/狗/鼠 + 排名 1–12；开 **龙27**（排名第 6），双/三/四均 0（未改口）
- [`341/`](./341/) — 锁 双狗/蛇 · 三狗/蛇/兔 · 四狗/蛇/兔/鸡 + 排名 1–12；开 **兔04**（排名第 3），双 0、三/四 1（未改口）
- [`342/`](./342/) — 锁 双牛/蛇 · 三牛/蛇/羊 · 四牛/蛇/羊/龙 + 排名 1–12；开 **羊12**（排名第 3），双 0、三/四 1（未改口）
- [`343/`](./343/) — 锁 双狗/蛇 · 三狗/蛇/龙 · 四狗/蛇/龙/猴 + 排名 1–12；开 **马01**（排名第 6），双/三/四均 0（未改口）
- [`344/`](./344/) — 锁 双狗/兔 · 三狗/兔/虎 · 四狗/兔/虎/龙 + 排名 1–12；开 **马13**（排名第 11），双/三/四均 0（未改口）
- [`345/`](./345/) — 锁 双鸡/猴 · 三鸡/猴/兔 · 四鸡/猴/兔/牛 + 排名 1–12；开 **鸡46**（排名第 1），双/三/四均 1（未改口）
- [`346/`](./346/) — 锁 双虎/兔 · 三虎/兔/猪 · 四虎/兔/猪/龙 + 排名 1–12；开 **牛18**（排名第 12），双/三/四均 0（未改口）
- [`347/`](./347/) — 锁 双鸡/猴 · 三鸡/猴/狗 · 四鸡/猴/狗/猪 + 排名 1–12；开 **蛇02**（排名第 7），双/三/四均 0（未改口）
- [`348/`](./348/) — 锁 双猪/牛 · 三猪/牛/鼠 · 四猪/牛/鼠/猴 + **特肖排名 1–12**（v2.2 无 am1x）；开码待回填

算法：[`algorithm.md`](./algorithm.md) · 白名单：[`materials-allowlist.md`](./materials-allowlist.md) · 栏目统计：[`source-accuracy.md`](./source-accuracy.md)  
抓取日程：[`stealth-schedule-plan.md`](./stealth-schedule-plan.md)  
历史开奖：[`../recent-50-draws.md`](../recent-50-draws.md)（回填时追加最新一期；**不能**单独支撑栏目命中）
