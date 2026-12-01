import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点绑独立子域名 shunsai.yunmouren.top，站点落在域名根路径，所以 base 用 '/'。
// 改域名时 site 与 base 一起改。
const origin = 'https://shunsai.yunmouren.top';

export default defineConfig({
  site: origin,
  base: '/',
  integrations: [sitemap()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
