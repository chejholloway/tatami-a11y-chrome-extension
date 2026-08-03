<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y 标志" width="120" />
</p>

## 以您的语言阅读本 README

| 语言 | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 翻译鸣谢

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome 扩展

这是一个轻量级 Chrome 扩展，为 `tatami-a11y` 组件提供可访问性审计面板。它会在当前活动标签页注入扫描器，查找 `tatami-a11y` 组件，运行 Axe 可访问性检查，并在小型弹出界面中显示可操作结果。

## 这个项目的用途

本仓库是围绕 `tatami-a11y` 组件库的可构建扩展包装器。它不是库本身。相反，它提供一个 Chrome 扩展，该扩展：

- 发现当前网页上的 `tatami-a11y` 组件
- 对这些组件运行自动 Axe 检查
- 显示违规、影响级别和 WCAG 指南
- 为常见可访问性问题生成小型内联修复代码片段
- 从 `console.warn` 捕获 Tatami 特定警告
- 提供快速链接面板，用于文档、storybook 和演示

其目标是通过浏览器扩展工作流帮助开发人员审计和改善 Tatami UI 组件的可访问性。

## 当前状态

- 该项目位于仓库根目录。
- 源文件位于 `extension/`。
- 构建输出写入 `dist/`。
- `dist/` 在 git 中被故意忽略，不应跟踪。
- 该扩展使用 Manifest V3 和服务工作线程背景脚本。
- `popup.html` 构建到 `dist/` 根目录，以匹配清单配置。

## 它希望实现的目标

- 为 Tatami 组件页面提供免安装的审计体验。
- 使用 `activeTab` 和按需脚本注入保持权限范围最小。
- 提供快速的开发者工作流，以便在不使用始终启用内容脚本的情况下扫描页面内容。
- 同时显示可访问性问题和 Tatami 特定的运行时警告。
- 帮助团队通过可复制的目标修复建议改进组件。

## 安装

此仓库使用 `pnpm`。

```bash
pnpm install
```

如果您尚未安装 pnpm，请先全局安装它：

```bash
npm install -g pnpm
```

## 构建

构建过程会编译 TypeScript 并打包扩展入口点。

```bash
pnpm build
```

这会将扩展文件输出到 `dist/`。构建的 `popup.html` 会输出到 `dist/popup.html`，以便清单正确加载它。

## 预览

由于这是 Chrome 扩展，浏览器中的预览通过从 `dist/` 加载未打包的扩展来完成。

1. 运行构建：
   ```bash
   pnpm build
   ```
2. 打开 Chrome 并转到 `chrome://extensions`。
3. 启用开发者模式。
4. 点击 `Load unpacked`，选择 `dist/` 文件夹。

## 测试

测试使用 Vitest 和 `extension/test/` 中的扩展 mock 辅助实现。

运行测试套件：

```bash
pnpm vitest run --reporter=verbose
```

如果您希望在开发过程中使用 watch 模式，请使用：

```bash
pnpm vitest
```

## 关键项目文件

- `package.json` — npm 脚本和依赖声明
- `tsconfig.json` — TypeScript 编译设置
- `vite.config.ts` — 打包和输出配置
- `extension/manifest.json` — Chrome 扩展清单
- `extension/background.ts` — service worker 消息处理和注入逻辑
- `extension/popup.ts` — 弹出 UI 和运行时行为
- `extension/scanner.ts` — 页面扫描器和 Axe 集成
- `extension/audit-panel.ts` — 审计面板 UI 逻辑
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
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## 贡献

### 修复 bug

1. 使用 `pnpm install` 安装依赖。
2. 在 `extension/` 或根配置中进行代码更改。
3. 运行相关测试：
   - `pnpm vitest run --reporter=verbose`
4. 构建以验证输出位置和清单对齐：
   - `pnpm build`
5. 如果更改了清单或构建输入，请确认 `dist/popup.html` 存在并在 `extension/manifest.json` 中引用。

### 添加功能

- 保持 Chrome 扩展的权限模型最小。
- 优先使用按需脚本注入，而不是始终启用的内容脚本。
- 如果添加新的可 web 访问资源，请更新 `extension/manifest.json` 并确认它们已编译到 `dist/`。
- 避免在 git 中跟踪生成文件；仅提交源代码和配置。

### 代码风格

- 在根目录和 `extension/` 中遵循现有的 TypeScript / ESM 风格。
- 如果测试或 service worker 导入使用导出 API，请保持它们的名称稳定。
- 在 Vite 构建图需要时，显式导入具有副作用的模块。

## 维护者备注

- `dist/` 已被故意忽略，且不应提交。
- 扩展使用根级仓库，而不是 `extension/` 内的嵌套 git 仓库。
- 如果需要为本地 Chrome 测试重新生成扩展，请使用 `pnpm build` 并将 `dist/` 作为未打包扩展加载。
- 清单配置为 Manifest V3，并使用 `service_worker`。

## 改进建议

- 添加 `pnpm test` 或 `pnpm lint` 脚本以简化常见工作流。
- 添加专用 README 或文档以说明扩展的构建和加载流程。
- 使用 Playwright 或 Puppeteer 为 Chrome 扩展添加真实的端到端测试。
- 为 Vitest 添加覆盖率报告并保持覆盖率基线。
- 改进弹出窗口的可访问性审计结果和复制片段反馈 UX。

---

如果您愿意，我还可以帮助为该仓库编写更小的 `CONTRIBUTING.md` 或 issue/PR 模板。
