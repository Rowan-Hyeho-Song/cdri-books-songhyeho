import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => {
  const { KAKAO_REST_API_KEY } = loadEnv(mode, process.cwd(), 'KAKAO_')

  // 브라우저에 API 키가 안 보이게 서버에서 붙여서 카카오로 전달
  const proxy = {
    '/api/books': {
      target: 'https://dapi.kakao.com',
      changeOrigin: true,
      rewrite: (path: string) => path.replace('/api/books', '/v3/search/book'),
      headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY}` },
    },
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      // tsconfig의 @/ 경로 사용
      tsconfigPaths: true,
    },
    server: { proxy },
    preview: { proxy },
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      setupFiles: './src/test/setup.ts',
    },
  }
})
