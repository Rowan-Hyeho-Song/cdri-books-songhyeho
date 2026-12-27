import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'

import Header from '@/components/common/Header'
import SearchPage from '@/pages/SearchPage'

// 첫 화면이 아닌 찜 목록은 실제로 이동할 때 불러온다.
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))

export default function App() {
  return (
    // 운영체제에서 '동작 줄이기'를 켠 사용자에게는 움직임을 줄인다.
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="mx-auto max-w-[1000px] px-5 pt-10 pb-20 sm:pt-20">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </MotionConfig>
  )
}
