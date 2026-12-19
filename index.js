import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { BUNDLED_SKILL_RANK } from "@deepseek-ai/dsh-skill";

export const name = "report-analyst";
export const inject = ["skills"];

const PROVIDER_NAME = "dsh-report-analyst";
const INVOCATION = { modelInvocable: true, userInvocable: true };

const DEFINITIONS = [
  {
    name: "report-analyst",
    description: "上市公司定期报告解读器：输入股票代码与报告期，获取季报/半年报/年报（三大报表 + 主要指标 + 业绩预告/快报 + 公告原文链接）与相关新闻舆情，完成纵向对比（同比/环比/多期趋势/科目异动雷达）、横向对比（同业对标/分位数排名）、五维量化评分（盈利/成长/偿债/营运/现金流 + 综合评级）与财务红旗体检，规则引擎生成中文亮点/风险/异动解读并一键导出 Word/PDF/PPT/Excel/Markdown/HTML 六种格式，支持 11 类知识库同步与读回；内置离线 demo、batch 批量评分排行与 history 本地评分历史。当用户提到年报解读、半年报解读、季报解读、财报分析、三大报表、业绩预告、同业对比、同比环比、财务评分、杜邦分析、财务红旗、财报导出、投研报告、批量财报、评分历史、earnings report 时使用。",
  },
];

const CANDIDATES = DEFINITIONS.map((definition) => {
  const url = new URL(`./skills/${definition.name}/SKILL.md`, import.meta.url);
  return {
    ...definition,
    invocation: INVOCATION,
    provider: PROVIDER_NAME,
    source: "bundled",
    resourceBase: {
      kind: "directory",
      path: fileURLToPath(new URL(`./skills/${definition.name}/`, import.meta.url)),
    },
    rank: BUNDLED_SKILL_RANK,
    locator: url,
  };
});

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve(CANDIDATES),
  async get(candidate) {
    if (!(candidate.locator instanceof URL)) {
      throw new Error("report-analyst skill locator must be a URL");
    }
    return {
      name: candidate.name,
      description: candidate.description,
      invocation: candidate.invocation,
      provider: candidate.provider,
      source: candidate.source,
      ...(candidate.resourceBase === undefined ? {} : { resourceBase: candidate.resourceBase }),
      content: stripFrontmatter(await readFile(candidate.locator, "utf8")),
    };
  },
};

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider);
}

function stripFrontmatter(value) {
  if (!value.startsWith("---\n")) return value;
  const end = value.indexOf("\n---\n", 4);
  return end === -1 ? value : value.slice(end + 5);
}
