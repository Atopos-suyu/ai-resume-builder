# 向量简历 · VectorResume

向量AI工作室成员投递用的开源 **AI 简历生成器**。

产品原则对齐两份被广泛使用的开源项目：

- [OpenResume](https://github.com/xitanggg/open-resume)：实时预览、单栏 ATS 友好排版、数据留在浏览器
- [Reactive Resume](https://github.com/amruthpillai/reactive-resume)：多模板、主题色、JSON 可移植、可选 AI 润色

再补上工作室投递真正需要的能力：岗位 JD 关键词匹配、中英双语、角色示例一键起步。

## 功能

- **实时 A4 预览**：左侧填表，右侧立刻看到成稿
- **三种单栏模板**：经典 / 现代 / 杂志衬线，避免双栏被 ATS 拆乱
- **ATS 匹配分**：粘贴 JD，标出已覆盖与待补齐关键词
- **AI 助手**：生成简介、润色要点、按岗位给裁剪建议
  - 配置 DeepSeek / OpenAI / 通义等 OpenAI 兼容接口
  - 没有密钥时走本地规则引擎，简历不外发
- **导出**：打印为可选中文本的 PDF，同时支持 JSON 与 Markdown
- **解析体检**：粘贴已有文本，看解析器第一眼能读到什么
- **多岗位草稿库**：按公司/职位另存版本，互不覆盖
- **投递检查清单**：联系方式、量化要点、日期、是否超过一页
- **求职信 / 投递邮件 / 面试提纲**：根据简历和 JD 生成，可复制
- **纯文本复制**：直接贴进招聘网站表单
- **工作室审阅链接**：数据放在 URL hash 里，不经过服务器
- **隐私默认**：草稿写入 `localStorage`，不强制注册

## 本地运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

```bash
npm test
npm run build
```

## 可选模型配置

复制 `.env.example` 为 `.env.local`，或在编辑器右侧「模型设置」里填写（密钥只存在浏览器）：

```
AI_API_KEY=
AI_BASE_URL=https://api.deepseek.com/v1
AI_MODEL=deepseek-chat
```

## 工作室用法

1. 打开编辑器，选「AI 应用工程师 / 全栈 / 英文投递」示例
2. 改成自己的经历，不要编造指标
3. 按公司「另存版本」，粘贴目标 JD，看 ATS 覆盖和检查清单
4. 生成求职信 / 邮件 / 面试提纲，复制审阅链接给工作室同学看
5. 导出 PDF 投递；招聘网站表单用「复制纯文本」

## 技术栈

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Zustand · Zod · Vitest

## License

MIT
