import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'

import Header from '@/components/common/Header'
import ScrollTopButton from '@/components/common/ScrollTopButton'
import SearchPage from '@/pages/SearchPage'

// 찜 목록은 들어갈 때 로드
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))

export default function App() {
  return (
    // OS '동작 줄이기' 설정 따라감
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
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
      <ScrollTopButton />
    </MotionConfig>
  )
}
