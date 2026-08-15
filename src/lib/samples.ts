import { createId } from "./id";
import type { Resume } from "./types";

export type RolePreset = {
  id: string;
  title: string;
  titleEn: string;
  blurb: string;
  resume: Resume;
};

function stamp(resume: Omit<Resume, "updatedAt">): Resume {
  return { ...resume, updatedAt: new Date().toISOString() };
}

export const SAMPLE_AI_ENGINEER: Resume = stamp({
  id: "sample-ai-engineer",
  locale: "zh",
  basics: {
    name: "林知远",
    headline: "AI 应用工程师 · 向量检索 / Agent 编排",
    email: "zhiyuan.lin@vector-ai.studio",
    phone: "138-0000-1024",
    location: "上海 · 可远程",
    website: "https://zhiyuan.vector-ai.studio",
    github: "github.com/zhiyuan-lin",
    linkedin: "linkedin.com/in/zhiyuan-lin",
    summary:
      "三年 AI 应用落地经验，擅长把大模型能力做成可评估、可观测的产品功能。在向量AI工作室负责检索增强与 Agent 工作流，能独立完成从数据清洗、评测集到线上灰度的闭环。",
  },
  work: [
    {
      id: createId("work"),
      company: "向量AI工作室",
      title: "AI 应用工程师",
      location: "上海",
      startDate: "2024-03",
      endDate: "",
      current: true,
      highlights: [
        "设计并上线工作室内部知识库 RAG，文档召回准确率从 61% 提升至 86%，客服平均响应时间下降 42%。",
        "搭建 Agent 工具调用与评测流水线，覆盖 120+ 业务用例，将幻觉率控制在 4% 以内。",
        "推动 Prompt / 模型 / 检索策略的版本化管理，支持一键回滚与 A/B 对比。",
      ],
    },
    {
      id: createId("work"),
      company: "星河数据",
      title: "机器学习工程师",
      location: "杭州",
      startDate: "2022-07",
      endDate: "2024-02",
      current: false,
      highlights: [
        "负责搜索排序特征平台，日均特征计算 2 亿条，线上 CTR 提升 9.3%。",
        "将实验周期从 2 周压缩到 3 天，沉淀可复用的离线评测与监控看板。",
      ],
    },
  ],
  education: [
    {
      id: createId("edu"),
      school: "浙江大学",
      degree: "硕士",
      major: "计算机科学与技术",
      startDate: "2020-09",
      endDate: "2022-06",
      details: "研究方向：信息检索与表示学习；GPA 3.8/4.0",
    },
  ],
  projects: [
    {
      id: createId("proj"),
      name: "StudioRAG",
      role: "负责人",
      url: "https://github.com/vector-ai-studio/studiorag",
      startDate: "2024-06",
      endDate: "2025-01",
      highlights: [
        "开源混合检索框架，支持关键词 + 向量 + rerank，默认适配中文文档切片。",
        "提供评测脚本与可观测面板，被 3 个工作室客户项目复用。",
      ],
    },
  ],
  skills: [
    {
      id: createId("skill"),
      name: "大模型应用",
      keywords: ["RAG", "Agent", "评测", "Prompt", "LangGraph", "LlamaIndex"],
    },
    {
      id: createId("skill"),
      name: "工程",
      keywords: ["Python", "TypeScript", "FastAPI", "Next.js", "PostgreSQL", "Redis"],
    },
    {
      id: createId("skill"),
      name: "检索与数据",
      keywords: ["Embedding", "Milvus", "pgvector", "Elasticsearch"],
    },
  ],
  certifications: [
    {
      id: createId("cert"),
      name: "AWS Machine Learning Specialty",
      issuer: "Amazon",
      date: "2024-11",
    },
  ],
  languages: [
    { id: createId("lang"), name: "中文", level: "母语" },
    { id: createId("lang"), name: "English", level: "流利 · CET-6 / 能独立写技术文档" },
  ],
});

export const SAMPLE_FULLSTACK: Resume = stamp({
  id: "sample-fullstack",
  locale: "zh",
  basics: {
    name: "苏晚晴",
    headline: "全栈工程师 · 产品工程 / 设计系统",
    email: "wanqing.su@vector-ai.studio",
    phone: "186-0000-2048",
    location: "深圳 · 可出差",
    website: "https://wanqing.dev",
    github: "github.com/wanqing-su",
    linkedin: "",
    summary:
      "全栈工程师，关注把 AI 能力做成用户真正愿意每天打开的产品。在向量AI工作室负责工作室官网、成员协作台和简历工具链，擅长 Next.js、设计系统与高保真交付。",
  },
  work: [
    {
      id: createId("work"),
      company: "向量AI工作室",
      title: "全栈工程师",
      location: "深圳",
      startDate: "2023-11",
      endDate: "",
      current: true,
      highlights: [
        "从 0 到 1 交付工作室协作台，覆盖项目看板、周报与素材库，周活跃成员达到 28 人。",
        "将设计稿到上线周期从 10 天缩短到 4 天，沉淀组件库与内容发布流水线。",
        "负责对外演示环境与权限隔离，支持客户 1 小时内完成私有化试用。",
      ],
    },
    {
      id: createId("work"),
      company: "青木互娱",
      title: "前端工程师",
      location: "广州",
      startDate: "2021-06",
      endDate: "2023-10",
      current: false,
      highlights: [
        "主导活动页搭建平台，运营同学可自助上线，峰值 QPS 1.2 万，零严重事故。",
        "推动性能治理，核心页面 LCP 从 3.8s 降至 1.6s。",
      ],
    },
  ],
  education: [
    {
      id: createId("edu"),
      school: "华南理工大学",
      degree: "本科",
      major: "软件工程",
      startDate: "2017-09",
      endDate: "2021-06",
      details: "优秀毕业生；前端技术社社长",
    },
  ],
  projects: [
    {
      id: createId("proj"),
      name: "向量简历",
      role: "产品工程",
      url: "https://github.com/Atopos-suyu/ai-resume-builder",
      startDate: "2026-01",
      endDate: "",
      highlights: [
        "为工作室成员打造本地优先的 AI 简历生成器，支持 ATS 评分、岗位匹配与一键导出。",
        "模板遵循单栏 ATS 友好排版，避免双栏解析失败。",
      ],
    },
  ],
  skills: [
    {
      id: createId("skill"),
      name: "前端",
      keywords: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand"],
    },
    {
      id: createId("skill"),
      name: "后端",
      keywords: ["Node.js", "PostgreSQL", "Prisma", "Docker"],
    },
    {
      id: createId("skill"),
      name: "协作",
      keywords: ["Figma", "设计系统", "Code Review", "CI/CD"],
    },
  ],
  certifications: [],
  languages: [
    { id: createId("lang"), name: "中文", level: "母语" },
    { id: createId("lang"), name: "English", level: "商务沟通" },
  ],
});

export const SAMPLE_EN: Resume = stamp({
  id: "sample-en",
  locale: "en",
  basics: {
    name: "Alex Chen",
    headline: "Machine Learning Engineer · Retrieval & Evaluation",
    email: "alex.chen@vector-ai.studio",
    phone: "+86 139-0000-4096",
    location: "Beijing, China · Remote OK",
    website: "https://alexchen.dev",
    github: "github.com/alex-chen-ml",
    linkedin: "linkedin.com/in/alexchen-ml",
    summary:
      "ML engineer focused on retrieval systems and trustworthy LLM features. At Vector AI Studio I own evaluation harnesses, hybrid search, and production guardrails so model upgrades ship with numbers, not vibes.",
  },
  work: [
    {
      id: createId("work"),
      company: "Vector AI Studio",
      title: "Machine Learning Engineer",
      location: "Beijing",
      startDate: "2024-01",
      endDate: "",
      current: true,
      highlights: [
        "Shipped hybrid search for the studio knowledge base; nDCG@10 improved from 0.54 to 0.71.",
        "Built an offline eval suite with 180 labeled tasks, blocking two regressions before launch.",
        "Partnered with product to add citation and refusal policies, cutting unsupported answers by 38%.",
      ],
    },
    {
      id: createId("work"),
      company: "Northwind Ads",
      title: "Applied Scientist",
      location: "Beijing",
      startDate: "2021-08",
      endDate: "2023-12",
      current: false,
      highlights: [
        "Owned ranking features for a mid-funnel ads model; +6.1% revenue at flat CAC.",
        "Introduced weekly error analysis reviews that became the team operating cadence.",
      ],
    },
  ],
  education: [
    {
      id: createId("edu"),
      school: "Tsinghua University",
      degree: "M.S.",
      major: "Electronic Engineering",
      startDate: "2019-09",
      endDate: "2021-06",
      details: "Thesis on representation learning for short-text retrieval",
    },
  ],
  projects: [
    {
      id: createId("proj"),
      name: "EvalKit",
      role: "Author",
      url: "https://github.com/vector-ai-studio/evalkit",
      startDate: "2024-08",
      endDate: "",
      highlights: [
        "Lightweight LLM evaluation CLI used across three studio client projects.",
        "Supports pairwise judging, regression gates, and HTML reports.",
      ],
    },
  ],
  skills: [
    {
      id: createId("skill"),
      name: "ML / LLM",
      keywords: ["PyTorch", "RAG", "Evaluation", "Fine-tuning", "Sentence Transformers"],
    },
    {
      id: createId("skill"),
      name: "Systems",
      keywords: ["Python", "FastAPI", "PostgreSQL", "Docker", "Airflow"],
    },
  ],
  certifications: [],
  languages: [
    { id: createId("lang"), name: "Chinese", level: "Native" },
    { id: createId("lang"), name: "English", level: "Professional working proficiency" },
  ],
});

export const ROLE_PRESETS: RolePreset[] = [
  {
    id: "ai",
    title: "AI 应用工程师",
    titleEn: "AI Engineer",
    blurb: "RAG、Agent、评测与上线闭环",
    resume: SAMPLE_AI_ENGINEER,
  },
  {
    id: "fullstack",
    title: "全栈工程师",
    titleEn: "Full-stack",
    blurb: "产品工程、设计系统、交付节奏",
    resume: SAMPLE_FULLSTACK,
  },
  {
    id: "en",
    title: "英文投递模板",
    titleEn: "English CV",
    blurb: "面向海外岗位的 ATS 单栏简历",
    resume: SAMPLE_EN,
  },
];
