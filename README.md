# SHUNSAI 瞬彩 · 产品站

「瞬彩」（ShunsaiLive）的产品站和使用说明。Astro 静态站，推 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages，绑独立子域名 `shunsai.yunmouren.top`。

内容按 ShunsaiLive 应用源码（v3.2.8）整理。产品形态：Folia 歌词舞台 + 动态 PV 引擎两套模式，VTS 虚拟角色联动，Spout 双向，超分省 GPU。

## 下载区为什么是「敬请期待」

新版 3.2.8 还在打包，GitHub 上现有的安装包跟本站写的新版本对不上，所以页面不给直接下载，只放一个去 Releases 看发布动态的链接。等正式发版，把 `src/pages/index.astro` 里首页和下载区的 `btn--disabled` 换成 `releases/latest` 链接。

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
| `public/` | 图标、Logo、Hero 背景、favicon、robots.txt、CNAME |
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
3. 每次推 `main`，`pages.yml` 自动 `npm ci`、`npm run build`、发布 `dist`。

站点用独立子域名 `shunsai.yunmouren.top`，落在域名根路径，`astro.config.mjs` 里 `site` 是这个域名、`base` 是 `/`。DNS 在 Cloudflare 加一条 CNAME：`shunsai` → `gaoxansheng.github.io`，代理状态选「仅 DNS」。仓库里有 `public/CNAME`，构建会把它带进 `dist`。首次绑域名后到 Settings → Pages 填一次 Custom domain，等证书签发。

## 上线前要改的

- **域名**：`astro.config.mjs` 的 `origin`、`public/robots.txt` 的 Sitemap、`public/CNAME` 三处换成实际域名。
- **下载入口**：发版后把 `btn--disabled` 换成下载链接。
- **版本号**：页面写的是 `v3.2.8`，跟应用一起更新。
- **仓库地址**：现在指向 `https://github.com/GaoXanSheng/SHUNSAI`，换了就全局替换。
