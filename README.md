# SHUNSAI 瞬彩 · 产品站

「瞬彩」（ShunsaiLive）的产品站和使用说明。Astro 静态站，推 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages。

内容按 ShunsaiLive 应用源码（v3.2.8）整理。版式参照同作者的 JIZURA Live 站点。

## 下载区为什么是「敬请期待」

新版 3.2.8 还在打包，GitHub 上现有的安装包跟本站写的新版本对不上，所以页面不给直接下载，只放了一个去 Releases 看发布动态的链接。等正式发版，把 `src/pages/index.astro` 里首页和下载区的 `btn--disabled` 换成 `releases/latest` 链接就行。

## 技术栈

- Astro 7，静态输出，带 `@astrojs/sitemap`
- 一个原生 CSS 文件做全部样式：`src/styles/global.css`
- 文档用 Content Collections + Markdown 维护
- 不用前端框架，交互只靠原生 `<dialog>`、`<details>` 和少量内联脚本

## 目录

| 路径 | 放什么 |
| --- | --- |
| `src/pages/index.astro` | 首页 |
| `src/pages/docs/index.astro` | 文档目录 |
| `src/pages/docs/[...slug].astro` | 文档详情页，带右下角悬浮目录 |
| `src/content/docs/*.md` | 六篇文档正文 |
| `src/layouts/Base.astro` | 布局：SEO、结构化数据、导航、页脚、灯箱 |
| `src/components/Toc.astro` | 悬浮目录组件 |
| `src/lib/base.ts` | base 路径处理 |
| `public/` | 原样发布的图标、Logo、Hero 背景、favicon、robots.txt |
| `.github/workflows/pages.yml` | 构建并发布到 Pages |
| `.github/workflows/ci.yml` | PR 和非 main 分支的构建检查 |

## 本地跑

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # 产物在 dist/
npm run preview  # 预览构建产物
```

## 发布到 GitHub Pages

1. 推到 `main`。
2. 仓库 Settings → Pages → Source 选 GitHub Actions。
3. 之后每次推 `main`，`pages.yml` 会自动 `npm ci`、`npm run build`、发布 `dist`。

自定义域名：Settings → Pages 填域名，DNS 加一条 CNAME 指向 `gaoxansheng.github.io`，Cloudflare 代理选「仅 DNS」。用 Actions 发布不需要 `CNAME` 文件。

现在按**项目站**发布：地址 `https://yunmouren.top/SHUNSAI-Website/`，`astro.config.mjs` 里 `base` 是 `/SHUNSAI-Website`。以后想换独立子域名（如 `shunsai.yunmouren.top`，站点落在域名根路径），把 `origin` 换成那个域名、`base` 改回 `/`，两处一起改。

## 上线前要改的

- **域名**：`astro.config.mjs` 的 `origin`（现为 `https://yunmouren.top`）和 `public/robots.txt` 的 Sitemap 换成实际域名。
- **下载入口**：发版后把 `btn--disabled` 换成下载链接。
- **版本号**：页面上写的是 `v3.2.8`，跟应用一起更新。
- **仓库地址**：现在指向 `https://github.com/GaoXanSheng/SHUNSAI`，换了就全局替换。
