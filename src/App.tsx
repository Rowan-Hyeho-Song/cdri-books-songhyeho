import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'

import Header from '@/components/common/Header'
import SearchPage from '@/pages/SearchPage'

// 첫 화면이 아닌 찜 목록은 실제로 이동할 때 불러온다.
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}
