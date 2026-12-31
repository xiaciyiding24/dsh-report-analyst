# dsh-report-analyst

**Project links / 项目入口**: [Star this repository / 点 Star](https://github.com/xiaciyiding24/dsh-report-analyst/stargazers) · [Download release package / 下载插件包](https://github.com/xiaciyiding24/dsh-report-analyst/releases/download/v0.1.0/dsh-report-analyst-0.1.0.tgz) · [Release notes / 版本说明](https://github.com/xiaciyiding24/dsh-report-analyst/releases/tag/v0.1.0)


Fetches listed-company periodic reports by stock code and period, runs vertical and peer comparisons with five-dimension scoring, and exports the analysis in six document formats.

按股票代码与报告期获取上市公司定期报告，做纵向与同业对比、五维评分，并导出六种格式的分析报告。

For DeepSeek Harness · 适用于 DeepSeek Harness（技能插件 / skill plugin）。

## What it does · 能做什么

The plugin registers one agent skill, `report-analyst`, with 4 workflows:

本插件注册一个 agent 技能 `report-analyst`，内含 4 条工作流：

| Flow · 流程 | What it does · 做什么 |
|---|---|
| Fetch 抓取 | Fetch statements, key metrics, earnings previews and announcement links by stock code and period, with news sentiment. 按代码与报告期抓三大报表、主要指标、业绩预告、公告原文与新闻舆情 · Fetches public sources and records the fetch time for every data point |
| Compare 对比 | YoY/QoQ/multi-period trends and anomaly radar, peer percentile ranking, similarities and differences. 同比环比与多期趋势、科目异动雷达、同业分位数排名与共性差异提炼 · Every comparison carries its source and sampling time |
| Score 评分 | Five-dimension scoring plus composite rating, score history and financial red-flag screening. 五维量化评分 + 综合评级 + 评分历史 + 财务红旗体检 · Rule engine, not a black-box guess: weights are configurable |
| Deliver 交付 | Chinese highlights/risks/anomalies notes, six export formats, 11 knowledge-base targets, batch ranking and offline demo. 中文解读、六种导出、11 类知识库同步、批量排行与离线 demo · Exports register CJK fonts end to end to avoid garbled charts |

## Design rules · 设计原则

- Evidence first: every number carries source and sampling time; never fabricate financial data. 数据先证据：每个数值带来源与采样时间，绝不编造财务数据。
- Graceful degradation: an unreachable source is declared in the report, never silently skipped. 降级必声明：数据源不可达要在报告里写明，不静默略过。
- Budgeted: batch runs isolate failures per target and cap tool calls per run. 成本受控：批量任务逐目标失败隔离，单轮调用数有上限。

## Plugin build optimizations · 本次插件化优化

- DSH tool mapping: file, search, shell, web and scheduling operations are routed to the harness tools in `references/dsh-integration.md`. 工具映射：文件、检索、命令行、网页与定时任务统一走 DSH 工具（见 `references/dsh-integration.md`）。
- Environment probe: `scripts/dsh_probe.py` checks Python, required scripts and output writability before a run, and prints a degradation hint as JSON. 环境探测：运行前检查 Python、关键脚本与输出目录可写性，并以 JSON 给出降级提示。
- Fixed output root `财报解读/` with an `index.md` catalog, plus a declared degradation matrix for unreachable sources. 固定输出根目录 `财报解读/` 与 `index.md` 索引，并为不可达数据源声明降级矩阵。
- Bilingual market metadata (`locale/en.json`, `locale/zh.json`), detail pages and preview artwork. 中英双语市场元数据、详情页与配图。

## Install · 安装

In DSH: open the plugin market and install **dsh-report-analyst**, or run:

```bash
dsh plugin add dsh-report-analyst
```

Requires DSH ≥ 0.3.0-rc.4 and Python 3.9+ for the bundled optional scripts (standard library only). No API keys, no runtime dependencies, no build scripts.

需要 DSH ≥ 0.3.0-rc.4；可选脚本需 Python 3.9+（仅标准库）。零配置、无 API Key、无运行时依赖、无构建脚本。

## Use · 使用

Just ask · 直接对 agent 说：

- 「解读 600519 的 2024 年报」 → Full pipeline: fetch → compare → score → Word/PDF export · 全流程解读与导出
- 「把 000858 和 600519 做同业对比」 → Peer benchmarking with percentile ranking · 同业对标与分位排名
- 「批量跑这 8 只股票的三季报」 → batch ranking with failure isolation · 批量评分排行（失败隔离）
- 「看看它近三年的评分变化」 → history local scoring history · 本地评分历史回溯
- 「没网也能演示吗」 → Offline demo with sample data · 离线样例全流程演示

The skill is also model-invocable: it loads automatically when your request matches its triggers. 技能同样可被模型自动调用：命中触发词时自动加载。

## Output · 落盘

All artifacts land in `财报解读/` inside your workspace · 所有产出写入工作区 `财报解读/`：

```
财报解读/
├── .config.json        # weights / passLine / KB targets · 打分权重与知识库目标
├── data/               # normalized statements & scores · 归一化报表与评分快照
├── exports/            # Word / PDF / PPT / Excel / MD / HTML · 六种导出
├── kb/                 # knowledge-base sync cache · 知识库同步缓存
└── index.md            # index of everything · 全部产出索引
```

## Structure · 仓库结构

```
index.js                       # cordis bundle entry: skill provider · 技能 provider 入口
cordis.patch.yml               # bundle layer declaration
skills/report-analyst/    # SKILL.md + references/ + scripts/ + templates/
locale/{en,zh}.json            # market display metadata · 市场展示元数据
docs/                          # detail page + preview artwork · 详情页与配图
assets/                        # raster icon + light/dark preview PNG
screenshots.json               # storefront screenshots · 市场截图声明
icon.svg                       # plugin icon · 插件图标
```

## License

MIT © report-analyst authors

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
