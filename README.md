# RoboCo 中文汉化 / RoboCo Chinese Localization

[中文](#中文) | [English](#english)

---

## 中文

RoboCo 面板的简体中文汉化脚本。

### 这是什么

[RoboCo](https://github.com/rennf93/roboco) 是一个开源、自托管的多 AI Agent 软件公司系统，管理面板只有英文。浏览器自带机翻会让面板反复重新加载甚至崩溃。本项目用一个用户脚本把面板界面翻译成简体中文，只替换文本，不改页面结构，不会崩溃。

### 在哪里用

- 本地部署的 RoboCo 面板：`http://localhost:3000`
- 浏览器：Chrome / Edge 等支持 Tampermonkey 的浏览器

### 为什么要用篡改猴（Tampermonkey）

篡改猴是浏览器扩展，用来运行用户脚本。汉化脚本需要它来注入页面、替换英文文本。没有它，脚本无处运行。篡改猴本身是免费、开源、广受使用的扩展。

### 怎么安装

1. 在 Chrome 应用商店安装 Tampermonkey（篡改猴）
2. 打开 `chrome://extensions`，开启右上角「开发者模式」
3. 点篡改猴的「详情」，开启「允许运行用户脚本」（这一步最容易漏，不开脚本不会运行）
4. 点浏览器右上角篡改猴图标 →「添加新脚本」
5. 全选删除编辑器内容，粘贴 `roboco-zh.user.js` 的全部内容，按 Ctrl+S 保存
6. 打开 http://localhost:3000 并刷新，界面变成中文即成功

### 翻译原理

- 整句词典：常用界面整句精确翻译
- 659 词英汉词典逐词兜底：任何页面新出现的英文，只要词在词典里就自动翻译，不用逐条添加
- 监听页面动态变化，新加载的内容自动翻译
- 跳过代码块、输入框，不影响功能
- 专有名词（模型名、人名）不翻译

### 许可证

MIT

---

## English

Simplified Chinese localization userscript for the RoboCo panel.

### What is this

[RoboCo](https://github.com/rennf93/roboco) is an open-source, self-hosted multi-agent AI software company. Its panel is English-only, and browser auto-translate makes the panel reload repeatedly or crash. This userscript translates the panel UI into Simplified Chinese by replacing text nodes only — no DOM structure changes, no crashes.

### Where to use it

- A locally deployed RoboCo panel: `http://localhost:3000`
- Browsers that support Tampermonkey, e.g. Chrome / Edge

### Why Tampermonkey

Tampermonkey is a browser extension that runs userscripts. The localization script needs it to inject into the page and replace English text. Without it, the script has nowhere to run. Tampermonkey is free, open-source, and widely used.

### Installation

1. Install Tampermonkey from the Chrome Web Store
2. Open `chrome://extensions` and enable Developer mode (top right)
3. Open Tampermonkey's Details page and enable "Allow user scripts" (easy to miss — without it, scripts won't run)
4. Click the Tampermonkey icon → "Add a new script"
5. Select all, delete, paste the full contents of `roboco-zh.user.js`, press Ctrl+S
6. Open http://localhost:3000 and refresh — the UI should be in Chinese

### How it works

- Phrase dictionary for exact UI strings
- 659-word English-Chinese fallback dictionary: any new English text is translated word by word automatically
- MutationObserver handles dynamically loaded content
- Skips code blocks and inputs, so functionality is unaffected
- Proper nouns (model names, person names) are left as-is

### License

MIT
