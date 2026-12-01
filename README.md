# SHUNSAI 瞬彩 · 产品站

「瞬彩」（ShunsaiLive）的产品站与使用说明，基于 Astro 7 静态构建，推到 `main` 后经 GitHub Actions 发布到 GitHub Pages（独立子域名 `shunsai.yunmouren.top`）。

文档内容按 ShunsaiLive v3.2.8 源码整理，涵盖 Folia 歌词舞台、动态 PV 引擎、VTube Studio 联动、Spout2 双向通道以及渲染缩放与超分设置。

## 下载入口说明

v3.2.8 尚未开放下载，页面不提供 GitHub Releases 入口，统一显示「敬请期待」，正式发版后再补上安装包链接。

## 目录结构

| 路径 | 内容 |
| --- | --- |
| `src/pages/index.astro` | 首页与交互式舞台预览 |
| `src/pages/docs/index.astro` | 文档目录 |
| `src/pages/docs/[...slug].astro` | 文档正文页（带桌面侧栏目录与上下篇导航） |
| `src/content/docs/*.md` | 六篇使用说明 |
| `src/layouts/Base.astro` | 页面框架、SEO、结构化数据、导航与图片灯箱 |
| `src/components/Toc.astro` | 页面目录组件 |
| `src/lib/base.ts` | base 路径规范化 |
| `src/styles/global.css` | 全站样式 |
| `public/` | 图标、favicon、robots.txt、CNAME |

## 本地运行

```bash
npm install
npm run dev      # http://0.0.0.0:3000/
npm run build    # 输出到 dist/
npm run preview  # 预览构建产物
```

## 上线前检查项

- **域名**：更换域名时同步修改 `astro.config.mjs` 的 `origin`、`public/robots.txt` 的 Sitemap 与 `public/CNAME`。
- **下载入口**：v3.2.8 正式发版后，在 `src/pages/index.astro` 补上安装包直链。
- **版本号**：页面与结构化数据中写的是 `v3.2.8`，随软件版本同步更新。
- **仓库地址**：目前指向 `https://github.com/GaoXanSheng/SHUNSAI`。
