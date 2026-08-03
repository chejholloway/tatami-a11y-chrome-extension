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

一个为 `tatami-a11y` 组件提供可访问性审计的 Chrome 扩展。它会扫描活动标签页中的 tatami-a11y 组件，运行自动化的 Axe 可访问性检查，并在弹出界面中显示带有可修复代码片段的结果。

## 它的功能

此扩展将 `tatami-a11y` 组件库包装为浏览器扩展。当您在使用 tatami-a11y 组件的页面上点击扩展图标时，它会：

- 通过 `data-tatami-component` 属性发现 tatami-a11y 组件
- 使用 WCAG 2.1 AA/AAA 和最佳实践规则对每个组件运行 Axe 可访问性检查
- 显示违反项及其影响级别（严重、重要、中等、轻微）和 WCAG 指导
- 生成可复制的代码片段以修复常见的可访问性问题
- 在专用面板中捕获 tatami 特定的控制台警告
- 提供指向文档、Storybook 和演示站点的快速链接

**[USAGE_cn.md](USAGE_cn.md)** — 开发者使用指南

## 当前状态

**完全实现的功能：**

- 带有 Axe-core 集成的页面扫描器（WCAG 2.1 AA/AAA + 最佳实践）
- 审计面板 UI，具有 escapeHtml 清理、焦点管理和减少运动支持
- 片段生成器，为 10+ 种常见违规类型提供修复模板
- 控制台警告拦截器，用于 tatami 特定警告（缓冲 100 项）
- 快速链接面板，提供指向文档、Storybook、演示、GitHub 和 npm 的链接

**测试覆盖率：**

- 145 个单元/集成测试（143 个通过，2 个在弹出警告处理中失败）
- 14 个使用 Playwright 的 E2E 测试（12 个通过，2 个由于扩展 ID 检测而不稳定）
- TypeScript 编译：干净（无错误）
- 构建系统：Vite + TypeScript，输出到 `dist/`

**权限模型：**

- 仅使用 `activeTab` + `scripting` 权限
- 通过弹出触发器按需注入（无始终运行的内容脚本）
- 无主机权限（用户必须明确打开弹出窗口进行扫描）

**已知限制：**

- E2E 测试在扩展 ID 检测方面存在间歇性失败
- 清单中未定义内容安全策略
- 无隐私政策文档（Chrome 网上应用店所需）
- 未在非 Chrome Chromium 浏览器上测试（Edge、Brave 等）
- 弹出窗口中警告限制硬编码为 50，拦截器中为 100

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
- `extension/scanner.ts` — 页面扫描器和 Axe 集成
- `extension/audit-panel.ts` — 审计面板 UI 逻辑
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
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts（单元/集成测试）
│   │   └── e2e/（Playwright 测试）
│   └── public/
│       └── icons/（16、32、48、128 px）
├── README.md（和 8 个翻译）
└── dist/（构建输出，被 git 忽略）
```

## 贡献

### 修复错误

1. 使用 `pnpm install` 安装依赖项。
2. 在 `extension/` 或根配置中进行代码更改。
3. 运行测试：`pnpm test` 和 `pnpm typecheck`。
4. 构建以验证：`pnpm build`。
5. 从 `dist/` 加载解压的扩展进行手动测试。

### 添加功能

- 保持权限范围最小（首选 `activeTab` 而非更广泛的权限）。
- 使用按需脚本注入而非始终运行的内容脚本。
- 如果添加可访问的 Web 资源，请更新 `extension/manifest.json`。
- 为新功能添加测试（单元/集成和 E2E（如适用））。
- 确保在渲染之前使用 `escapeHtml` 清理所有用户派生的内容。

### 代码风格

- 遵循现有的 TypeScript / ESM 风格。
- 如果导出的 API 名称被测试或服务工作者使用，请保持其稳定。
- 对于渲染到扩展 UI 中的任何用户页面派生内容，请使用 `escapeHtml`。

## 安全考虑

- 所有用户页面派生的字符串（选择器、属性值、文本内容）在渲染到 popup.ts、audit-panel.ts 和 quick-links.ts 之前都通过 `escapeHtml` 进行清理
- Axe-core 失败被捕获并返回空数组而不是抛出
- 权限模型是最小的：仅 `activeTab` + `scripting`
- 不会将数据发送到外部服务器；所有处理都是本地的
- **缺失：** 应该在提交到商店之前将内容安全策略添加到 manifest.json

## 维护者说明

- `dist/` 被故意 git 忽略，永远不应提交。
- 扩展使用 Manifest V3 和后台服务工作者脚本。
- E2E 测试使用 Playwright 的 Chromium；由于扩展 ID 检测的时间问题，它们可能不稳定。
- 扩展专门针对 Chrome 进行测试；其他 Chromium 浏览器未经过测试。

## 已知问题

- popup.test.ts 中的 2 个单元测试由于警告处理边缘情况而失败（预期数组长度不匹配）
- 2 个 E2E 测试由于 Playwright 中的扩展 ID 检测问题而间歇性失败
- 无隐私政策文档（Chrome 网上应用店提交所需）
- manifest.json 中未定义内容安全策略
- 硬编码限制（弹出窗口中 50 个警告，拦截器中 100 个）应该是可配置的
- 无 CONTRIBUTING.md 或问题/PR 模板
- CI 中未强制执行覆盖率阈值
- 未定义版本控制/changelog 流程
- 未考虑卸载/更新处理
- 未测试跨浏览器兼容性（Edge、Brave 等）

## 生产就绪检查清单

**阻止程序（必须在商店提交之前修复）：**

- 添加隐私政策文档
- 将内容安全策略添加到 manifest.json
- 修复 popup.test.ts 中 2 个失败的单元测试（警告处理）
- 修复 E2E 测试不稳定性（扩展 ID 检测）
- 添加 CONTRIBUTING.md 或贡献部分
- 添加问题/PR 模板

**最好有（提高质量但不阻止）：**

- 使警告限制可配置
- 在 CI 中强制执行覆盖率阈值
- 定义版本控制/changelog 流程
- 在 Edge/Brave/其他 Chromium 浏览器上测试
- 考虑卸载/更新处理
- 将 lint 脚本添加到 package.json（已存在但未记录）
- 改进弹出窗口 UX 以进行可访问性审计结果
- 添加更全面的 E2E 覆盖率

---

⚠️ **翻译说明：** 此翻译已进行结构更新以匹配新的英文版本，但新章节的技术准确性尚未由母语人士验证。建议在完全依赖此翻译进行技术决策之前进行审查。

此扩展正在积极维护。欢迎贡献，特别是针对上面列出的生产就绪阻止程序。
