<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y 标志" width="120" />
</p>

## 以您的语言阅读本 README

| 语言                                          | README                             |
| :-------------------------------------------- | :--------------------------------- |
| 🇺🇸 English                                    | [README.md](README.md)             |
| 🌐 العربية (Arabic)                           | [README_ar.md](README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](README_kr.md)       |

### 🙏🏽 翻译鸣谢

特别感谢 [Mark Mind](https://www.markmind.dev/) 使这些翻译成为可能。

# tatami-a11y Chrome 扩展

一个为 `tatami-a11y` 组件提供可访问性审计的 Chrome 扩展。它会扫描活动标签页中的 tatami-a11y 组件，运行自动化的 Axe 可访问性检查，并显示带有可操作修复代码片段的结果。

该扩展提供两个界面：一个 **DevTools 面板**（主要，用于活跃的开发工作流程）和一个 **弹出窗口**（次要，用于快速的一次性扫描）。有关完整演练，请参阅 [USAGE.md](USAGE.md)。

## 它的功能

当您在使用了 tatami-a11y 组件的页面上打开 DevTools 面板或点击扩展图标时，扩展会：

- 通过 `data-tatami-component` 属性发现 tatami-a11y 组件
- 使用 WCAG 2.1 AA/AAA 和最佳实践规则对每个组件运行 Axe 可访问性检查
- 根据 WCAG 2.2 AA 审计扩展自身的 UI（参见 [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md)）
- 显示违反项及其影响级别（严重、重要、中等、轻微）和 WCAG 指导
- 生成可复制的代码片段以修复常见的可访问性问题
- 在专用面板中捕获 tatami 特定的控制台警告
- 提供指向文档、Storybook 和演示站点的快速链接

## 当前状态

**[USAGE.md](USAGE.md)** — 使用扩展的开发者指南

**完全实现的功能：**

- 带有 JetBrains Mono Nerd Font UI 外观的 DevTools 审计面板
- 用于快速单页扫描的弹出快捷访问界面
- 带有 Axe-core 集成的页面扫描器（WCAG 2.1 AA/AAA + 最佳实践）
- 审计面板 UI，具有 escapeHtml 清理、焦点管理和减少运动支持
- 片段生成器，为 10+ 种常见违规类型提供修复模板
- 控制台警告拦截器，用于 tatami 特定警告（缓冲至 100 项）
- 快速链接面板，提供指向文档、Storybook、演示、GitHub 和 npm 的链接
- 扩展自身 UI（弹出窗口 + 审计面板）的 WCAG 2.2 AA 审计 — 已验证干净无违规

**测试覆盖率：**

- 145 个单元/集成测试（全部通过）
- 14 个使用 Playwright 的 E2E 测试（全部通过）
- TypeScript 编译：干净（无错误）
- 构建系统：Vite + TypeScript，输出到 `dist/`
- CI：所有作业在 `main` 分支上均通过（lint、类型检查、单元测试、E2E、依赖检查、清单验证）

**权限模型：**

- 仅使用 `activeTab` + `scripting` 权限
- 通过弹出窗口/面板触发按需注入（无始终运行的内容脚本）
- 无主机权限（用户必须明确打开弹出窗口或面板才能扫描）

**已知限制：**

- 未在非 Chrome Chromium 浏览器上测试（Edge、Brave 等）
- 警告限制在弹出窗口中硬编码为 50，在拦截器中为 100
- CI 中未强制执行覆盖率阈值

## 隐私政策

此扩展完全在您的浏览器中本地处理所有数据。不会向外部服务器传输任何数据。有关详细信息，请参阅 [PRIVACY.md](PRIVACY.md)。

## 安装

此仓库使用 `pnpm`。

```bash
pnpm install
```

如果您尚未安装 pnpm，请先全局安装：

```bash
npm install -g pnpm
```

## 构建

构建过程编译 TypeScript 并打包扩展入口点。

```bash
pnpm build
```

这会将扩展文件输出到 `dist/`。构建的 `popup.html` 将在 `dist/extension/popup.html` 中发出，以匹配清单配置。

## 预览

由于这是 Chrome 扩展，浏览器中的预览通过从 `dist/` 加载解压的扩展来处理。

1. 运行构建：
   ```bash
   pnpm build
   ```
2. 打开 Chrome 并转到 `chrome://extensions`。
3. 启用开发者模式。
4. 点击 `Load unpacked` 并选择 `dist/` 文件夹。

## 测试

运行单元和集成测试套件：

```bash
pnpm test
```

使用 Playwright 运行 E2E 测试：

```bash
pnpm e2e
```

不构建的类型检查：

```bash
pnpm typecheck
```

代码库 lint：

```bash
pnpm lint
```

## 关键项目文件

- `package.json` — npm 脚本和依赖声明
- `tsconfig.json` — TypeScript 编译设置
- `vite.config.ts` — 打包和输出配置
- `extension/manifest.json` — Chrome 扩展清单（Manifest V3）
- `extension/background.ts` — 服务工作者消息处理程序和注入逻辑
- `extension/popup.ts` — 弹出 UI 和运行时行为
- `extension/panel.ts` — DevTools 审计面板 UI 和运行时行为
- `extension/devtools.html` — DevTools 面板注册页面
- `extension/scanner.ts` — 页面扫描器和 Axe 集成
- `extension/audit-panel.ts` — 可注入审计面板 UI 逻辑
- `extension/snippet-generator.ts` — 修复片段生成
- `extension/warning-interceptor.ts` — 控制台警告捕获
- `extension/quick-links.ts` — 快速链接功能和样式

## 目录结构

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── devtools.html
│   ├── devtools.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── panel.html
│   ├── panel.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── public/
│   │   ├── logo.png
│   │   ├── favicon.ico
│   │   ├── fonts/ (JetBrains Mono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (单元/集成测试)
│   │   └── e2e/ (Playwright 测试)
│   └── dist/ (构建输出，git 忽略)
├── README.md (以及 8 个翻译)
├── USAGE.md (以及 8 个翻译)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## 贡献

有关开发环境设置、编码指南和测试说明，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 安全考虑

- 所有用户页面派生的字符串（选择器、属性值、文本内容）在渲染到 popup.ts、audit-panel.ts 和 quick-links.ts 之前都通过 `escapeHtml` 进行清理
- Axe-core 失败被捕获并返回空数组而不是抛出
- 权限模型是最小的：仅 `activeTab` + `scripting`
- 不会将数据发送到外部服务器；所有处理都是本地的
- 扩展页面的内容安全策略已在 `manifest.json` 中定义

## 维护者说明

- `dist/` 被故意 git 忽略，永远不应提交。
- 扩展使用 Manifest V3 和后台服务工作者脚本。
- E2E 测试使用 Playwright 的 Chromium 无头运行，并在 CI 中保持稳定。
- 扩展专门针对 Chrome 进行测试；其他 Chromium 浏览器未经过测试。

## 已知问题

- 硬编码限制（弹出窗口中 50 个警告，拦截器中 100 个）应该是可配置的
- CI 中未强制执行覆盖率阈值
- 未定义版本控制/changelog 流程
- 未考虑卸载/更新处理
- 未测试跨浏览器兼容性（Edge、Brave 等）

## 生产就绪检查清单

**阻止程序（必须在商店提交之前修复）：**

- 在非 Chrome Chromium 浏览器上测试（Edge、Brave 等）
- 定义版本控制/changelog 流程
- 添加卸载/更新处理

**最好有（提高质量但不阻止）：**

- 使警告限制可配置
- 在 CI 中强制执行覆盖率阈值
- 改进弹出窗口 UX 以进行可访问性审计结果
- 添加更全面的 E2E 覆盖率

---

此扩展正在积极维护。欢迎贡献，特别是针对上面列出的生产就绪阻止程序。
