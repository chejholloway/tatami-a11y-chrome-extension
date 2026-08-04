<p align="center">
  <img src="../../extension/public/logo.png" alt="tatami-a11y 标志" width="120" />
</p>

## 以您的语言阅读本 README

| Language                                      | README                               |
| :-------------------------------------------- | :----------------------------------- |
| 🇺🇸 English                                    | [README.md](../../../README.md)      |
| 🌐 العربية (Arabic)                           | [README_ar.md](./README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./README_kr.md)       |

### 🙏🏽 翻译鸣谢

特别感谢 [Mark Mind](https://www.markmind.dev/) 使这些翻译成为可能。

# tatami-a11y Chrome 扩展

一个用于审计 [tatami-a11y](https://github.com/chejholloway/tatami-a11y) 组件可访问性问题的 Chrome 扩展。它会扫描活动标签页中的 `tatami-a11y` 组件，运行自动化的 Axe 检查，并通过 DevTools 面板或弹出窗口（随您方便）显示带有可操作修复代码片段的结果。

## ⚠️ 安装前须知：这需要一个尚未发布的 `tatami-a11y` 版本

扫描器通过在页面上查找 `data-tatami-component`
属性来发现组件。**该属性在当前已发布的 `tatami-a11y`（1.2.0）中并不存在。**
在核心库发布并添加该属性之前，这个扩展在运行已发布包的真实页面上将找不到任何组件——
其他一切（面板、弹出窗口、审计 UI、片段生成器）都能正常工作，但实际的检测步骤
目前无组件可检测。

这是横亘在「已构建并通过测试」与「对真实站点有用」之间
唯一真正的障碍。它正作为对核心库的一项独立、经过明确审查的改动进行中——
请参阅 `DATA_ATTR_PROPOSAL.md`（一旦存在）或项目的跟踪问题。

## 它的功能

当您在使用了 `tatami-a11y` 组件的页面上打开 DevTools 面板或点击扩展
图标时，扩展会：

- 通过 `data-tatami-component` 发现 `tatami-a11y` 组件（待上述核心库发布后生效）
- 使用 WCAG 2.1 AA/AAA 和最佳实践规则对每个组件运行 Axe 检查
- 显示带有影响级别和 WCAG 指导的违规项
- 为常见违规项生成可复制的修复代码片段
- 在专用面板中捕获 `tatami-a11y` 特有的控制台警告
- 提供指向文档、Storybook 和演示站点的快速链接

完整演练请参阅 [USAGE.md](../../../USAGE.md)。

## 当前状态

**界面：** DevTools 面板（主要）和弹出窗口（次要，用于快速的一次性扫描）。两者共享相同的扫描/审计逻辑。

**已实现并通过测试：**

- 集成了 Axe-core 的页面扫描器
- 审计面板，具有净化渲染、焦点管理和减少运动支持
- 覆盖 10+ 种常见违规类型的片段生成器
- 控制台警告拦截器（缓冲至 100 项）
- 快捷链接面板
- 扩展自身 UI 已按 WCAG 2.2 AA 审计 — 参见 `WCAG-2.2-AA-AUDIT-REPORT.md`
- 145 个单元/集成测试、14 个 E2E 测试全部通过；CI 在 `main` 分支上为绿色

**权限模型：** 仅 `activeTab` + `scripting`。通过弹出窗口或面板触发按需注入——无始终运行的内容脚本，无主机权限。

**已知限制，如实说明：**

- 需要尚未发布的 `tatami-a11y` 核心更新（`data-tatami-component`）才能真正检测组件——参见上方警告
- 专门针对 Chrome 测试；其他 Chromium 浏览器（Edge、Brave）尚未尝试
- 警告缓冲区限制（弹出窗口 50、拦截器 100）为硬编码，不可配置
- CI 中未强制执行覆盖率阈值

## 隐私

所有处理都在您的浏览器中本地进行。不会有任何内容被传输到任何地方。参见 [PRIVACY.md](../../../PRIVACY.md)。

## 安装

```bash
pnpm install
```

如果您还没有 pnpm：`npm install -g pnpm`

## 构建

```bash
pnpm build
```

输出到 `dist/`。

## 预览

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. 启用开发者模式
4. 点击「Load unpacked」→ 选择 `dist/`

## 测试

```bash
pnpm test        # 单元/集成
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## 关键项目文件

- `extension/manifest.json` — MV3 清单
- `extension/background.ts` — 服务工作线程、消息处理、注入
- `extension/popup.ts` / `extension/panel.ts` — 两个界面
- `extension/scanner.ts` — 扫描器 + Axe 集成
- `extension/audit-panel.ts` — 审计 UI 逻辑
- `extension/snippet-generator.ts`、`extension/warning-interceptor.ts`、`extension/quick-links.ts`
- `CHANGELOG.md` — 版本历史（Keep a Changelog，语义化版本控制）

## 贡献

参见 [CONTRIBUTING.md](../../../CONTRIBUTING.md)。

## 安全

- 所有来自用户页面的内容在渲染前都通过 `escapeHtml` 进行净化
- Axe-core 失败会被捕获而不是抛出
- 最小权限模型；无外部数据传输
- 扩展页面在 `manifest.json` 中定义了 CSP

---

此扩展正在积极维护中。欢迎贡献。
