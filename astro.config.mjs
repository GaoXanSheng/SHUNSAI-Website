import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点域名（自定义域名时 site 用完整域名、base 用 '/'；改域名时两者一起改）。
const origin = 'https://shunsai.yunmouren.top';

export default defineConfig({
  site: origin,
  base: '/',
  integrations: [sitemap()],
});
