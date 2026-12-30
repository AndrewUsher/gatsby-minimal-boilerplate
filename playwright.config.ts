import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:9000'

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: 'pnpm serve --host 127.0.0.1',
    url: baseURL,
    timeout: 60_000
  }
})
