# tatami-a11y Chrome 扩展程序 — 使用指南

本指南解释如何使用 tatami-a11y Chrome 扩展程序来审核您的 Web 应用程序中 tatami-a11y 组件的可访问性。

## 为本地使用安装扩展程序

该扩展程序可以在 Chrome 中作为未打包的扩展程序加载，用于本地开发和测试。有关详细安装步骤，请参阅 [README.md 的预览部分](../../../README.md#preview)。

快速摘要：

1. 构建扩展程序：`pnpm build`
2. 打开 Chrome 并导航到 `chrome://extensions`
3. 启用开发者模式
4. 点击"加载已解压的扩展程序"并选择 `dist/extension/` 文件夹

## 在弹出窗口和 DevTools 面板之间选择

该扩展程序为可访问性审核提供了两个入口点：

### 弹出窗口 (Popup)

- **何时使用：** 在单个页面上进行快速扫描，当您没有打开 DevTools 时
- **如何访问：** 点击 Chrome 工具栏中的扩展程序图标
- **最适合：** 随意检查、快速审核、喜欢简单界面的用户

### DevTools 面板

- **何时使用：** 在活跃开发期间，当您已经打开 DevTools 时
- **如何访问：** 打开 Chrome DevTools（F12 或 Cmd+Option+I），然后在 DevTools 侧边栏中查找"tatami-a11y Audit"面板
- **最适合：** 开发工作流程、组件迭代期间的重复扫描、当您已经在调试时

两个界面访问相同的底层扫描逻辑并共享组件检测，因此无论您使用哪个，结果都是一致的。

## 触发扫描和读取结果

### 触发扫描

**从弹出窗口：**

1. 导航到包含 tatami-a11y 组件的页面
2. 点击扩展程序图标打开弹出窗口
3. 打开弹出窗口时自动运行扫描

**从 DevTools 面板：**

1. 在包含 tatami-a11y 组件的页面上打开 Chrome DevTools
2. 从侧边栏选择"tatami-a11y Audit"面板
3. 点击"扫描页面"按钮

### 理解扫描结果

结果按组件组织，显示页面上找到的每个 tatami-a11y 组件及其可访问性违规。

**影响级别：**

- **严重 (Critical)：** 阻碍残障用户访问的紧急问题
- **重要 (Serious)：** 重大可访问性障碍
- **中等 (Moderate)：** 严重程度较低但仍有问题
- **轻微 (Minor)：** 美观或轻微的可访问性问题

**组件显示：**
每个组件显示：

- 组件名称（例如："accordion"、"button"、"dialog"）
- 违规数量（按严重程度颜色编码）
- 带有描述的违规详细信息

**违规详细信息：**
每个违规包括：

- 影响徽章（critical/serious/moderate/minor）
- 可访问性问题的描述
- 解释问题的帮助文本
- WCAG 参考链接（指向官方 WCAG 文档）
- 操作按钮："复制修复"和"检查"

## 使用生成的修复代码片段

该扩展程序为修复常见的可访问性问题生成代码片段。

**要使用修复片段：**

1. 在扫描结果中查找违规
2. 点击"复制修复"按钮
3. 按钮文本暂时更改为"已复制！"
4. 将片段粘贴到您的代码中
5. 根据您的特定组件实现调整片段

**示例：**
对于颜色对比度违规，片段提供：

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

该片段包括特定的 WCAG 要求和您可以调整到代码中的修复示例。

## 控制台警告面板

该扩展程序包括一个控制台警告拦截器，用于捕获 tatami-a11y 特定的警告。

**它捕获的内容：**

- 专门来自 tatami-a11y 组件的警告
- 关于可访问性问题的开发者警告
- 组件初始化问题

**为什么它与 Axe 扫描结果不同：**

- Axe 扫描结果检测结构性可访问性问题（缺少标签、键盘陷阱等）
- 控制台警告捕获 tatami 特定的开发者消息和组件问题
- 一起使用两者以进行全面调试

**读取控制台警告：**

- 警告出现在弹出窗口/面板的"控制台警告"部分
- 每个警告显示消息、源和时间戳
- 帮助识别 Axe 可能遗漏的组件级问题

## 快速链接仪表板

该扩展程序在弹出窗口和面板的页脚中提供对 tatami-a11y 资源的快速访问。

**可用链接：**

- **Storybook：** 交互式组件示例和文档
- **Docs：** 完整的 API 文档和使用指南
- **Demo：** 展示 tatami-a11y 组件的实时演示站点
- **Astro Demo：** 与 Astro 框架集成的示例
- **Privacy：** 扩展程序的隐私政策

这些链接帮助您在调试可访问性问题时快速参考文档。

## 端到端示例

让我们通过一个现实的场景：修复对话框组件中的可访问性问题。

**场景：** 您有一个对话框组件，由于颜色对比度差而未通过可访问性检查。

**步骤 1：构建并加载扩展程序**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**步骤 2：打开您的应用程序**
在 Chrome 中导航到包含对话框组件的页面。

**步骤 3：运行扫描**

- 点击扩展程序图标打开弹出窗口
- 扫描自动运行

**步骤 4：读取结果**
您看到：

- 组件："dialog"有 1 个违规
- 影响："critical"
- 描述："Elements must have sufficient color contrast"
- 帮助文本解释 4.5:1 对比度比率要求

**步骤 5：获取修复**

- 点击违规上的"复制修复"
- 片段显示：

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**步骤 6：应用修复**

- 更新对话框组件的 CSS 以使用建议的颜色
- 确保您的文本和背景满足对比度要求

**步骤 7：验证修复**

- 重新加载您的应用程序
- 再次打开扩展程序弹出窗口
- 对话框组件现在显示"0 violations"

**步骤 8：检查控制台警告**

- 查看"控制台警告"部分是否有任何 tatami 特定问题
- 没有与您的对话框组件相关的警告

**结果：** 您的对话框组件现在通过了具有适当颜色对比度的可访问性检查。

## 有效使用的技巧

1. **频繁扫描：** 在开发期间运行扫描，而不仅仅是在部署之前
2. **从严重/重要开始：** 优先修复高影响的违规
3. **使用两个界面：** 在开发期间使用 DevTools 面板，弹出窗口用于快速检查
4. **检查控制台警告：** 查看 Axe 结果和控制台警告以获得完整覆盖
5. **参考 WCAG 文档：** 使用提供的 WCAG 链接深入理解要求
6. **使用屏幕阅读器测试：** 扩展程序捕获代码问题，但使用实际的辅助技术进行测试

## 故障排除

**扩展程序未加载：**

- 确保您最近运行了 `pnpm build`
- 检查您选择了 `dist/extension/` 文件夹，而不是 `dist/`
- 尝试从 chrome://extensions 重新加载扩展程序

**扫描未找到组件：**

- 验证您的组件具有 `data-tatami-component` 属性
- 检查页面实际使用 tatami-a11y 组件
- 确保您在正确的选项卡上（扩展程序扫描活动选项卡）

**修复片段不起作用：**

- 根据您的特定组件结构调整片段
- 检查片段针对正确的元素
- 如果样式未应用，请验证 CSS 特异性

**控制台警告未出现：**

- 确保 tatami-a11y 组件实际记录警告
- 检查警告拦截器是否处于活动状态（加载扩展程序时自动）
- 加载扩展程序后刷新页面

## 其他资源

- [Chrome 扩展程序文档](https://developer.chrome.com/docs/extensions/)
- [WCAG 2.1 指南](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe 文档](https://www.deque.com/axe/)
- [tatami-a11y 文档](https://tatami-a11y-docs.surge.sh)
