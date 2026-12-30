import { defineConfig } from '@playwright/test'

const dev = process.env.TEST_DEV === '1'
const baseURL = dev ? 'http://127.0.0.1:9300' : 'http://127.0.0.1:9000'

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: dev ? 'pnpm exec gatsby develop --host 127.0.0.1 --port 9300' : 'pnpm serve --host 127.0.0.1',
    url: baseURL,
    timeout: 60_000
  }
})
