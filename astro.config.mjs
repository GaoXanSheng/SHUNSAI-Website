import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 当前以 GitHub Pages 项目站发布：https://yunmouren.top/SHUNSAI-Website/
// 若改为独立子域名（如 shunsai.yunmouren.top）在域名根路径服务，
// 把 origin 改成该域名、base 改回 '/'，两者要一起改。
const origin = 'https://yunmouren.top';

export default defineConfig({
  site: origin,
  base: '/SHUNSAI-Website',
  integrations: [sitemap()],
});
