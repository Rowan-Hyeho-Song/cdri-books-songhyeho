import { MotionConfig } from 'motion/react'
import { Navigate, Route, Routes } from 'react-router'

import Header from '@/components/common/Header'
import ScrollTopButton from '@/components/common/ScrollTopButton'
import FavoritesPage from '@/pages/FavoritesPage'
import SearchPage from '@/pages/SearchPage'

export default function App() {
  return (
    // OS '동작 줄이기' 설정 따라감
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Header />
      <main className="mx-auto max-w-[1000px] px-5 pt-10 pb-20 sm:pt-20">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ScrollTopButton />
    </MotionConfig>
  )
}
