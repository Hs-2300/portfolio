# 黄欣然 · 技术美术作品集

## 预览

Windows 可运行 `pwsh -File E:\Work\website\portfolio\start-preview.ps1`，脚本会自动使用项目目录；已有可用预览时直接打开 Gold 中文详情。新启动时请保留终端窗口。固定端口为 4321，占用时明确报错，不自动换端口。Gold 中文详情：<http://localhost:4321/portfolio/zh/projects/gold-of-historia/>。
安装 Node.js 后在本目录运行 `npm install`，再运行 `npm run dev`。打开终端显示的 localhost 地址。手机与电脑连接同一 Wi-Fi，访问终端显示的 Network 地址（如系统防火墙提示，请允许专用网络）。

构建：`npm run build`；预览构建：`npm run preview`。未配置部署或发布。

## 添加作品
编辑 `src/data/projects.js`，复制一个项目对象并填写唯一的 `slug`、`title`、`category`、`tools`、`description`、`role`。数组顺序就是首页顺序。详情页自动生成。

素材放在 `public/media/` 下，项目对象可增加 `cover:'/media/example.jpg'`、`video:'/media/example.mp4'`、`gallery:[{src:'/media/step.jpg',caption:'制作过程说明'}]`。有视频显示视频，否则显示封面；两者均无则显示明确占位。装饰几何图形不是实际作品。

首页文案、关于与联系方式在 `src/pages/index.astro`；样式在 `src/styles/global.css`；详情模板在 `src/pages/projects/[slug].astro`。首页背景视频和复杂轮盘暂为预留。

简历下载文件为 `public/resume.md`，来自原始简历。项目内容依据用户提供的简历整理，未使用参考图的人物、作品或信息。请在对外使用前检查联系方式和项目披露范围。

## 本地布局更新
个人页为 `/aboutme/`，肖像为 `public/portrait.png`。`src/data/site.js` 配置 `resumePdf`（提供真实 PDF 后填写路径）、`heroVideo`、`showCarousel`。轮盘结构默认隐藏，开启后仍是待实现区域。项目可添加 `playUrl`，仅有链接才显示在线试玩按钮；发布页 url 与试玩链接分开管理。卡片职责来自 role。

## 双语与昵称
默认英文 /portfolio/，中文 /portfolio/zh/。共享模板 src/components/Home.astro 与 Project.astro；界面译文 src/data/i18n.js；项目英文与中文在 src/data/projects.js 分开维护。新增文字请同时补齐两种语言。媒体路径保持公用。中文字体使用系统宋体，英文 Arial；肖像 CSS 灰度显示。公开别名为 Hs-2300，与 DNS 无关。public/resume.md 按要求未改动，仍包含真实姓名与个人经历。
