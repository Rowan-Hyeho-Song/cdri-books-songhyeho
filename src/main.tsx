import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import App from '@/App'
import { syncTabs } from '@/stores/syncTabs'
import '@/styles/index.css'

// 폰트 CSS가 커서 첫 화면을 막지 않게 따로 불러옴
void import('@fontsource-variable/noto-sans-kr')

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 탭에 돌아올 때마다 불러온 목록을 전부 다시 요청하지 않게
      staleTime: Infinity,
      retry: 1,
      // 기본값은 오프라인이면 멈춰서 '결과 없음'으로 보임. 바로 실패시켜서 오류로 표시
      networkMode: 'always',
    },
  },
})

syncTabs()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
