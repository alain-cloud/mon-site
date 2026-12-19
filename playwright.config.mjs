import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'e2e',workers:2,timeout:35000,
  use:{baseURL:process.env.SITE_URL||'http://127.0.0.1:4195',reducedMotion:'reduce'},
  webServer:process.env.SITE_URL?undefined:{command:'npm run preview -- --host 127.0.0.1 --port 4195 --strictPort',url:'http://127.0.0.1:4195'},
  projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}}))
})
