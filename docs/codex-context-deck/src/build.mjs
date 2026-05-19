import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import {
  Presentation,
  PresentationFile,
  row,
  column,
  grid,
  layers,
  panel,
  text,
  shape,
  rule,
  fill,
  hug,
  fixed,
  wrap,
  grow,
  fr,
  auto,
} from "@oai/artifact-tool";

const W = 1920;
const H = 1080;

const C = {
  paper: "#F7F4EC",
  paper2: "#FFFDF8",
  ink: "#171613",
  muted: "#6F6A61",
  line: "#DCD4C6",
  orange: "#F0642E",
  orangeSoft: "#FFE7D9",
  blue: "#2F6FB1",
  blueSoft: "#E6F0FB",
  green: "#557C45",
  greenSoft: "#E8F2E2",
  black: "#10100E",
  dark: "#1D1B18",
  white: "#FFFDF8",
  gold: "#C4933A",
  goldSoft: "#F7E9C7",
};

const FONT = "Microsoft YaHei";
const MONO = "Consolas";

const titleStyle = { fontFamily: FONT, fontSize: 58, bold: true, color: C.ink };
const subtitleStyle = { fontFamily: FONT, fontSize: 25, color: C.muted };
const bodyStyle = { fontFamily: FONT, fontSize: 24, color: C.ink };
const labelStyle = { fontFamily: FONT, fontSize: 16, bold: true, color: C.muted };
const monoStyle = { fontFamily: MONO, fontSize: 20, color: C.ink };

function t(value, options = {}) {
  return text(value, {
    width: options.width ?? fill,
    height: options.height ?? hug,
    name: options.name,
    columnSpan: options.columnSpan,
    rowSpan: options.rowSpan,
    style: {
      fontFamily: FONT,
      ...options.style,
    },
  });
}

function pathText(value, options = {}) {
  return text(value, {
    width: options.width ?? fill,
    height: hug,
    name: options.name,
    columnSpan: options.columnSpan,
    rowSpan: options.rowSpan,
    style: {
      ...monoStyle,
      ...options.style,
    },
  });
}

function bg(color = C.paper) {
  return shape({ name: "background", width: fill, height: fill, fill: color });
}

function footer(index, section) {
  return row(
    { name: "footer", width: fill, height: hug, align: "end", justify: "between", gap: 24 },
    [
      t(section, {
        name: "footer-section",
        width: wrap(900),
        style: { fontSize: 15, color: C.muted },
      }),
      t(String(index).padStart(2, "0"), {
        name: "footer-page",
        width: fixed(56),
        style: { fontSize: 16, bold: true, color: C.orange, alignment: "right" },
      }),
    ],
  );
}

function titleStack(title, subtitle, eyebrow) {
  return column(
    { name: "title-stack", width: fill, height: hug, gap: 14 },
    [
      eyebrow
        ? t(eyebrow, {
            name: "eyebrow",
            width: wrap(760),
            style: { ...labelStyle, color: C.orange },
          })
        : null,
      t(title, {
        name: "slide-title",
        width: fill,
        style: titleStyle,
      }),
      subtitle
        ? t(subtitle, {
            name: "slide-subtitle",
            width: fill,
            style: subtitleStyle,
          })
        : null,
    ].filter(Boolean),
  );
}

function slideRoot(slide, { title, subtitle, eyebrow, section, index, children, background = C.paper }) {
  slide.compose(
    layers({ name: "slide-stage", width: fill, height: fill }, [
      bg(background),
      grid(
        {
          name: "slide-root",
          width: fill,
          height: fill,
          columns: [fr(1)],
          rows: [auto, fr(1), auto],
          rowGap: 34,
          padding: { x: 86, y: 62 },
        },
        [titleStack(title, subtitle, eyebrow), children, footer(index, section)],
      ),
    ]),
    { frame: { left: 0, top: 0, width: W, height: H }, baseUnit: 8 },
  );
}

function chip(label, color = C.orange, width = 180) {
  return panel(
    {
      name: `chip-${label}`,
      width: fixed(width),
      height: hug,
      padding: { x: 18, y: 9 },
      fill: "#FFFFFFA0",
      line: { fill: color, width: 2 },
      borderRadius: 999,
      align: "center",
      justify: "center",
    },
    t(label, {
      width: fill,
      style: { fontSize: 18, bold: true, color, alignment: "center" },
    }),
  );
}

function compactPanel({ title, body, color = C.orange, fillColor = C.orangeSoft, name }) {
  return panel(
    {
      name,
      width: fill,
      height: fill,
      padding: { x: 26, y: 22 },
      fill: fillColor,
      line: { fill: color, width: 2 },
      borderRadius: 16,
    },
    column({ width: fill, height: fill, gap: 12 }, [
      t(title, { width: fill, style: { fontSize: 27, bold: true, color } }),
      t(body, { width: fill, style: { fontSize: 21, color: C.ink } }),
    ]),
  );
}

function bulletList(items, color = C.ink, fontSize = 24) {
  return column(
    { name: "bullet-list", width: fill, height: hug, gap: 12 },
    items.map((item) =>
      row({ width: fill, height: hug, gap: 12, align: "start" }, [
        t("•", { width: fixed(26), style: { fontSize, bold: true, color: C.orange } }),
        t(item, { width: fill, style: { fontSize, color } }),
      ]),
    ),
  );
}

export function makeDeck() {
  const deck = Presentation.create({ slideSize: { width: W, height: H } });

  // 1. Cover
  {
    const slide = deck.slides.add();
    slide.compose(
      layers({ name: "cover-stage", width: fill, height: fill }, [
        bg(C.dark),
        shape({ name: "cover-rail", width: fixed(165), height: fill, fill: C.orange }),
        grid(
          {
            name: "cover-grid",
            width: fill,
            height: fill,
            columns: [fr(1.05), fr(0.95)],
            columnGap: 80,
            padding: { x: 120, y: 82 },
          },
          [
            column({ name: "cover-copy", width: fill, height: fill, gap: 30, justify: "between" }, [
              column({ width: fill, height: hug, gap: 18 }, [
                chip("内部教学", C.orange, 150),
                t("把上下文\n变成团队资产", {
                  name: "cover-title",
                  width: wrap(860),
                  style: { fontSize: 92, bold: true, color: C.white },
                }),
                t("基于 example 仓库：AGENTS、Skills、Subagents、Hooks、Rules 一次讲清楚。", {
                  name: "cover-promise",
                  width: wrap(780),
                  style: { fontSize: 28, color: "#D7CFC0" },
                }),
              ]),
              row({ width: fill, height: hug, justify: "between", align: "end" }, [
                t("星陀智能 产品研发部", {
                  width: wrap(420),
                  style: { fontSize: 19, color: "#D7CFC0" },
                }),
                t("2026", {
                  width: fixed(110),
                  style: { fontSize: 20, bold: true, color: C.orange, alignment: "right" },
                }),
              ]),
            ]),
            column({ name: "cover-map", width: fill, height: fill, gap: 22, justify: "center" }, [
              pathText("AGENTS.md", { style: { fontSize: 28, bold: true, color: C.white } }),
              rule({ width: fixed(360), stroke: C.orange, weight: 5 }),
              pathText(".agents/skills/", { style: { fontSize: 28, color: "#F4D2BD" } }),
              pathText(".codex/agents/", { style: { fontSize: 28, color: "#BFD8EF" } }),
              pathText(".codex/hooks.json", { style: { fontSize: 28, color: "#CDE0C3" } }),
              pathText(".codex/rules/default.rules", { style: { fontSize: 28, color: "#F3E0B0" } }),
              t("一个可复制的 Codex 配置沙盘", {
                width: wrap(560),
                style: { fontSize: 22, color: "#D7CFC0" },
              }),
            ]),
          ],
        ),
      ]),
      { frame: { left: 0, top: 0, width: W, height: H }, baseUnit: 8 },
    );
  }

  // 2. Engineering translation
  slideRoot(deck.slides.add(), {
    index: 2,
    section: "参考工作坊概念：先翻译成工程术语",
    eyebrow: "00 / 概念翻译",
    title: "先用工程直觉理解",
    subtitle: "不要先背 AI 黑话；这个仓库把 Codex 资产拆成配置、函数、事件、审批门和并行工人。",
    children: grid(
      {
        name: "analogy-grid",
        width: fill,
        height: fill,
        columns: [fr(1), fr(1)],
        rows: [fr(1), fr(1), fr(1)],
        columnGap: 24,
        rowGap: 22,
      },
      [
        compactPanel({
          name: "agents-analogy",
          title: "AGENTS.md = scoped README + runtime config",
          body: "告诉 Agent 当前作用域的事实、边界、命令和禁区。",
          color: C.orange,
          fillColor: C.orangeSoft,
        }),
        compactPanel({
          name: "skills-analogy",
          title: "Skills = workflow library",
          body: "把多步流程封装成按需调用的能力，不挤占常驻上下文。",
          color: C.blue,
          fillColor: C.blueSoft,
        }),
        compactPanel({
          name: "hooks-analogy",
          title: "Hooks = event listener",
          body: "在 SessionStart、PreToolUse、Stop 等事件上自动做确定性检查。",
          color: C.green,
          fillColor: C.greenSoft,
        }),
        compactPanel({
          name: "rules-analogy",
          title: "Rules = approval policy",
          body: "用命令前缀表达 allow、prompt、forbidden 三种审批行为。",
          color: C.gold,
          fillColor: C.goldSoft,
        }),
        compactPanel({
          name: "subagents-analogy",
          title: "Subagents = explicit parallel workers",
          body: "只有用户明确要求并行代理时才启动；读、审、查证、修复可以分工。",
          color: C.ink,
          fillColor: "#EDE7DB",
        }),
        column({ width: fill, height: fill, justify: "center", gap: 20 }, [
          t("一句话", { width: fill, style: { fontSize: 24, bold: true, color: C.orange } }),
          t("AGENTS 写稳定边界；Skills 写流程函数；Hooks 写事件触发；Rules 写审批门；Subagents 写显式并行。", {
            width: fill,
            style: { fontSize: 34, bold: true, color: C.ink },
          }),
        ]),
      ],
    ),
  });

  // 3. Why this repo exists
  slideRoot(deck.slides.add(), {
    index: 3,
    section: "仓库定位",
    eyebrow: "01 / 问题定义",
    title: "这个仓库不是业务项目，而是团队配置沙盘",
    subtitle: "它解决的不是“会不会用 AI”，而是“经验有没有进入仓库和流程”。",
    children: grid(
      {
        name: "problem-solution",
        width: fill,
        height: fill,
        columns: [fr(1), auto, fr(1)],
        columnGap: 42,
        alignItems: "center",
      },
      [
        column({ width: fill, height: hug, gap: 16 }, [
          t("旧方式", { style: { fontSize: 26, bold: true, color: C.muted } }),
          bulletList([
            "同样的边界每次重新讲",
            "工具、命令、验证标准散在聊天记录里",
            "Agent 重新猜上下文，行为不稳定",
          ], C.ink, 23),
        ]),
        t("→", { width: fixed(90), style: { fontSize: 66, bold: true, color: C.orange, alignment: "center" } }),
        column({ width: fill, height: hug, gap: 16 }, [
          t("现在", { style: { fontSize: 26, bold: true, color: C.orange } }),
          bulletList([
            "常驻规则放 `AGENTS.md`",
            "专项流程放 `.agents/skills/`",
            "检查与审批放 `.codex/hooks` 和 `.codex/rules`",
          ], C.ink, 23),
        ]),
      ],
    ),
  });

  // 4. Asset map
  slideRoot(deck.slides.add(), {
    index: 4,
    section: "项目层资产地图",
    eyebrow: "02 / 看地图",
    title: "先看文件树，再讲运行时行为",
    subtitle: "这份 PPT 只讲仓库内相对路径；避免把某台机器的路径写进可复制模板。",
    children: grid(
      {
        name: "asset-map",
        width: fill,
        height: fill,
        columns: [fixed(86), fr(1.35), fr(2.1), fr(1.25)],
        rows: [fr(1), fr(1), fr(1), fr(1), fr(1)],
        columnGap: 18,
        rowGap: 14,
      },
      [
        ...[
          ["01", "AGENTS.md", "全仓库稳定约定，进入仓库时先读。", "上下文加载"],
          ["02", ".agents/skills/", "按需加载的专项工作流，避免把流程塞进 AGENTS。", "技能发现"],
          ["03", ".codex/agents/", "项目级 custom agents，只在明确并行委派时使用。", "显式并行"],
          ["04", ".codex/hooks.json", "生命周期事件绑定 PowerShell 脚本。", "运行时行为"],
          ["05", ".codex/rules/default.rules", "命令前缀审批规则：allow / prompt / forbidden。", "审批行为"],
        ].flatMap(([num, file, role, layer]) => [
          panel({ fill: C.dark, borderRadius: 12, width: fill, height: fill, align: "center", justify: "center" },
            t(num, { style: { fontSize: 24, bold: true, color: C.white, alignment: "center" } })),
          pathText(file, { style: { fontSize: 24, bold: true, color: C.ink } }),
          t(role, { style: { fontSize: 22, color: C.ink } }),
          t(layer, { style: { fontSize: 20, bold: true, color: C.orange } }),
        ]),
      ],
    ),
  });

  // 5. AGENTS
  slideRoot(deck.slides.add(), {
    index: 5,
    section: "AGENTS.md 使用边界",
    eyebrow: "03 / 常驻说明",
    title: "AGENTS.md 只放稳定、少量、作用域内的规则",
    subtitle: "它替代的是反复交代，不是 PRD、API 文档或个人备忘录。",
    children: grid(
      {
        name: "agents-boundary",
        width: fill,
        height: fill,
        columns: [fr(1), fr(1)],
        columnGap: 44,
      },
      [
        column({ width: fill, height: fill, gap: 18 }, [
          chip("应该写", C.green, 140),
          bulletList([
            "项目身份和真实交付边界",
            "常用命令与文件职责",
            "子代理使用边界",
            "提交前检查和安全禁区",
          ], C.ink, 25),
          pathText("AGENTS.md / src/AGENTS.override.md / services/payments/AGENTS.override.md", {
            style: { fontSize: 19, color: C.green },
          }),
        ]),
        column({ width: fill, height: fill, gap: 18 }, [
          chip("不要写", C.orange, 140),
          bulletList([
            "密钥、令牌、个人账号、客户数据",
            "当天计划、临时排期、未确认猜测",
            "整份 PRD 或接口文档全文",
            "某台机器的绝对路径",
          ], C.ink, 25),
          t("判断标准：换一个人、换一个 Agent，读完能不能安全开始做事。", {
            width: fill,
            style: { fontSize: 28, bold: true, color: C.orange },
          }),
        ]),
      ],
    ),
  });

  // 6. Skills
  slideRoot(deck.slides.add(), {
    index: 6,
    section: "技能是可复用流程",
    eyebrow: "04 / Workflow library",
    title: "Skills 像函数库",
    subtitle: "每个技能都有触发场景和固定产出；这个仓库已经放了四个示例。",
    children: grid(
      {
        name: "skills-table",
        width: fill,
        height: fill,
        columns: [fr(1.25), fr(1.65), fr(1.55)],
        rows: [auto, fr(1), fr(1), fr(1), fr(1)],
        columnGap: 22,
        rowGap: 14,
      },
      [
        t("技能", { style: { ...labelStyle, color: C.orange } }),
        t("什么时候触发", { style: { ...labelStyle, color: C.orange } }),
        t("产出", { style: { ...labelStyle, color: C.orange } }),
        ...[
          [".agents/skills/codex-interactive-tutor/SKILL.md", "学习、讲解、上手这个仓库", "按课程路线带练习"],
          [".agents/skills/codex-config-review/SKILL.md", "修改 AGENTS、hooks、rules、skills", "范围、行为、风险、验证"],
          [".agents/skills/pr-review-brief/SKILL.md", "准备本地变更的 PR 评审摘要", "风险、测试、审阅备注"],
          [".agents/skills/release-note-writer/SKILL.md", "把实现细节转成内部发布说明", "影响、验证、回滚"],
        ].flatMap(([skill, trigger, output]) => [
          pathText(skill, { style: { fontSize: 17, color: C.ink } }),
          t(trigger, { style: { fontSize: 21, color: C.ink } }),
          t(output, { style: { fontSize: 21, bold: true, color: C.blue } }),
        ]),
      ],
    ),
  });

  // 7. Subagents
  slideRoot(deck.slides.add(), {
    index: 7,
    section: "子代理是显式并行能力",
    eyebrow: "05 / Parallel agents",
    title: "Subagents 不是默认流程，只有明确要求才启动",
    subtitle: "这个仓库的重点是给并行代理明确边界：谁读、谁审、谁查证、谁修。",
    children: column({ width: fill, height: fill, gap: 36, justify: "center" }, [
      row({ width: fill, height: hug, gap: 16, align: "center" }, [
        column({ width: grow(1), height: hug, gap: 10 }, [
          panel({ width: fill, height: fixed(58), padding: { x: 18, y: 10 }, fill: C.blueSoft, line: { fill: C.blue, width: 2 }, borderRadius: 14, align: "center", justify: "center" },
            pathText("pr_explorer", { style: { fontSize: 23, bold: true, color: C.blue, alignment: "center" } })),
          t("只读梳理代码路径，返回证据。", { style: { fontSize: 20, color: C.ink, alignment: "center" } }),
        ]),
        t("→", { width: fixed(46), style: { fontSize: 42, bold: true, color: C.orange, alignment: "center" } }),
        column({ width: grow(1), height: hug, gap: 10 }, [
          panel({ width: fill, height: fixed(58), padding: { x: 18, y: 10 }, fill: C.orangeSoft, line: { fill: C.orange, width: 2 }, borderRadius: 14, align: "center", justify: "center" },
            pathText("reviewer", { style: { fontSize: 23, bold: true, color: C.orange, alignment: "center" } })),
          t("查正确性、安全、回归和测试缺口。", { style: { fontSize: 20, color: C.ink, alignment: "center" } }),
        ]),
        t("→", { width: fixed(46), style: { fontSize: 42, bold: true, color: C.orange, alignment: "center" } }),
        column({ width: grow(1), height: hug, gap: 10 }, [
          panel({ width: fill, height: fixed(58), padding: { x: 18, y: 10 }, fill: C.greenSoft, line: { fill: C.green, width: 2 }, borderRadius: 14, align: "center", justify: "center" },
            pathText("docs_researcher", { style: { fontSize: 23, bold: true, color: C.green, alignment: "center" } })),
          t("核对官方文档和版本行为。", { style: { fontSize: 20, color: C.ink, alignment: "center" } }),
        ]),
        t("→", { width: fixed(46), style: { fontSize: 42, bold: true, color: C.orange, alignment: "center" } }),
        column({ width: grow(1), height: hug, gap: 10 }, [
          panel({ width: fill, height: fixed(58), padding: { x: 18, y: 10 }, fill: C.goldSoft, line: { fill: C.gold, width: 2 }, borderRadius: 14, align: "center", justify: "center" },
            pathText("ui_fixer", { style: { fontSize: 23, bold: true, color: C.gold, alignment: "center" } })),
          t("问题明确后做小范围 UI 修复。", { style: { fontSize: 20, color: C.ink, alignment: "center" } }),
        ]),
      ]),
      t("主线程保留阻塞任务；worker 类代理必须给清楚文件或模块所有权。", {
        width: fill,
        style: { fontSize: 34, bold: true, color: C.ink, alignment: "center" },
      }),
      pathText("docs/subagents.md + .codex/agents/*.toml", {
        style: { fontSize: 24, color: C.muted, alignment: "center" },
      }),
    ]),
  });

  // 8. Hooks and rules
  slideRoot(deck.slides.add(), {
    index: 8,
    section: "确定性检查和审批门",
    eyebrow: "06 / Event system",
    title: "Hooks 把提醒前移，Rules 把高风险命令变成审批策略",
    subtitle: "一个负责事件触发，一个负责命令前缀决策；二者都影响运行时行为。",
    children: grid(
      {
        name: "hooks-rules-grid",
        width: fill,
        height: fill,
        columns: [fr(1.4), fr(1)],
        columnGap: 48,
      },
      [
        column({ width: fill, height: fill, gap: 18, justify: "center" }, [
          ...[
            ["SessionStart", "加载工作区上下文"],
            ["PreToolUse", "命令和编辑前检查"],
            ["PermissionRequest", "审批前补充风险说明"],
            ["PostToolUse", "失败、权限、冲突后复核"],
            ["Stop", "最终回复前提醒验证状态"],
          ].map(([event, desc]) =>
            row({ width: fill, height: hug, gap: 20, align: "center" }, [
              panel(
                { width: fixed(250), height: hug, padding: { x: 18, y: 12 }, fill: C.dark, borderRadius: 12 },
                t(event, { style: { fontSize: 22, bold: true, color: C.white, alignment: "center" } }),
              ),
              t(desc, { style: { fontSize: 24, color: C.ink } }),
            ]),
          ),
        ]),
        column({ width: fill, height: fill, gap: 22, justify: "center" }, [
          compactPanel({
            name: "allow-rule",
            title: "allow",
            body: "`git status`、`git diff` 等只读检查可以直接放行。",
            color: C.green,
            fillColor: C.greenSoft,
          }),
          compactPanel({
            name: "prompt-rule",
            title: "prompt",
            body: "`gh pr view` 这类网络或账号相关操作先提示确认。",
            color: C.gold,
            fillColor: C.goldSoft,
          }),
          compactPanel({
            name: "forbidden-rule",
            title: "forbidden",
            body: "`git reset --hard`、递归删除默认禁止。",
            color: C.orange,
            fillColor: C.orangeSoft,
          }),
        ]),
      ],
    ),
  });

  // 9. Learning path
  slideRoot(deck.slides.add(), {
    index: 9,
    section: "学习路线",
    eyebrow: "07 / 从看地图到改造练习",
    title: "这不是讲完就结束，而是一条可带练的路线",
    subtitle: "`docs/learning-path.md` 把课程拆成 7 步，每一步都有要看的文件和练习。",
    children: column({ width: fill, height: fill, gap: 26, justify: "center" }, [
      row({ width: fill, height: hug, gap: 14, align: "center" }, [
        ...["看地图", "AGENTS", "技能", "子代理", "钩子", "规则", "改造"].map((label, i) =>
          column({ width: grow(1), height: hug, gap: 12, align: "center" }, [
            panel(
              {
                width: fixed(82),
                height: fixed(82),
                fill: i === 0 ? C.orange : C.paper2,
                line: { fill: i === 0 ? C.orange : C.line, width: 2 },
                borderRadius: 999,
                align: "center",
                justify: "center",
              },
              t(String(i), {
                width: fill,
                style: { fontSize: 28, bold: true, color: i === 0 ? C.white : C.ink, alignment: "center" },
              }),
            ),
            t(label, { width: fill, style: { fontSize: 21, bold: true, color: C.ink, alignment: "center" } }),
          ]),
        ),
      ]),
      rule({ width: fill, stroke: C.line, weight: 3 }),
      grid(
        { width: fill, height: hug, columns: [fr(1), fr(1), fr(1)], columnGap: 34 },
        [
          compactPanel({
            name: "lesson-files",
            title: "每课先读文件",
            body: "例如先读 `README.md` 和 `docs/codex-structure.html`，再进入具体资产。",
            color: C.blue,
            fillColor: C.blueSoft,
          }),
          compactPanel({
            name: "lesson-question",
            title: "每课一个练习",
            body: "让学习者自己判断：它何时加载、影响哪一层、常见误区是什么。",
            color: C.green,
            fillColor: C.greenSoft,
          }),
          compactPanel({
            name: "lesson-change",
            title: "最后做小改造",
            body: "新增 skill、agent、rule 或 hook，并说明行为影响和验证命令。",
            color: C.orange,
            fillColor: C.orangeSoft,
          }),
        ],
      ),
    ]),
  });

  // 10. Live exercise
  slideRoot(deck.slides.add(), {
    index: 10,
    section: "现场练习",
    eyebrow: "08 / 让经验有去处",
    title: "用这个仓库完成一轮资产沉淀",
    subtitle: "目标不是做一份漂亮说明，而是让下一次 Agent 和同事都能复用。",
    children: grid(
      {
        name: "exercise-grid",
        width: fill,
        height: fill,
        columns: [fr(1), fr(1), fr(1)],
        columnGap: 34,
      },
      [
        compactPanel({
          name: "exercise-1",
          title: "1. 先打开地图",
          body: "打开 docs/codex-structure.html。\n确认树形层级和文件职责。",
          color: C.blue,
          fillColor: C.blueSoft,
        }),
        compactPanel({
          name: "exercise-2",
          title: "2. 选一个资产改造",
          body: "例如新增一个只读 agent、一个专项 skill，或一条 forbidden rule。",
          color: C.green,
          fillColor: C.greenSoft,
        }),
        compactPanel({
          name: "exercise-3",
          title: "3. 说明影响层级",
          body: "它影响上下文加载、运行时行为、审批行为，还是技能发现？",
          color: C.orange,
          fillColor: C.orangeSoft,
        }),
      ],
    ),
  });

  // 11. Closing
  {
    const slide = deck.slides.add();
    slide.compose(
      layers({ name: "closing-stage", width: fill, height: fill }, [
        bg(C.paper),
        grid(
          {
            name: "closing-root",
            width: fill,
            height: fill,
            columns: [fr(1)],
            rows: [fr(1), auto],
            rowGap: 26,
            padding: { x: 104, y: 78 },
          },
          [
            column({ width: fill, height: fill, gap: 28, justify: "center" }, [
              t("一句话带走", { width: fill, style: { fontSize: 26, bold: true, color: C.orange } }),
              t("AGENTS 是入口说明\nSkills 是函数库\nHooks 是事件系统\nRules 是审批门\nSubagents 是显式并行能力", {
                name: "closing-title",
                width: wrap(1320),
                style: { fontSize: 68, bold: true, color: C.ink },
              }),
              t("这个仓库的价值，不在于文件多，而在于经验终于有了可读、可复用、可验证的去处。", {
                width: wrap(1180),
                style: { fontSize: 30, color: C.muted },
              }),
            ]),
            footer(11, "收口：经验必须进入仓库和流程"),
          ],
        ),
      ]),
      { frame: { left: 0, top: 0, width: W, height: H }, baseUnit: 8 },
    );
  }

  return deck;
}

async function main() {
  const deck = makeDeck();
  await fs.mkdir("output", { recursive: true });

  const pptx = await PresentationFile.exportPptx(deck);
  await pptx.save("output/output.pptx");

  console.log(
    JSON.stringify(
      {
        ok: true,
        slides: deck.slides.items.length,
        pptx: "output/output.pptx",
      },
      null,
      2,
    ),
  );
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
