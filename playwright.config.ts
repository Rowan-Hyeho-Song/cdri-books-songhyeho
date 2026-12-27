import { defineConfig, devices } from '@playwright/test'

const INFINITE_URL = 'http://localhost:5175'
const PAGINATION_URL = 'http://localhost:5176'

export default defineConfig({
  testDir: './e2e',
  // 동시에 돌리면 부하 측정값이 흔들려서 하나씩 실행
  workers: 1,
  use: { ...devices['Desktop Chrome'], trace: 'retain-on-failure' },
  // 목록 방식마다 서버를 따로 띄워서 확인
  projects: [
    {
      name: '무한 스크롤',
      testIgnore: 'pagination.spec.ts',
      use: { baseURL: INFINITE_URL },
    },
    {
      name: '페이지네이션',
      testMatch: 'pagination.spec.ts',
      use: { baseURL: PAGINATION_URL },
    },
  ],
  webServer: [
    {
      command: 'npm run dev -- --port 5175 --strictPort',
      url: INFINITE_URL,
    },
    {
      command: 'npm run dev:pagination -- --port 5176 --strictPort',
      url: PAGINATION_URL,
    },
  ],
})
