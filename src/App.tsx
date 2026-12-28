import { LazyMotion, MotionConfig } from 'motion/react'
import { Navigate, Route, Routes } from 'react-router'

import Header from '@/components/common/Header'
import ScrollTopButton from '@/components/common/ScrollTopButton'
import FavoritesPage from '@/pages/FavoritesPage'
import SearchPage from '@/pages/SearchPage'

// 애니메이션 기능은 용량이 커서 첫 화면을 그리는 동안 따로 불러옴
const motionFeatures = import('@/utils/motionFeatures').then(
  (module) => module.default,
)

// 못 받으면 투명한 시작 상태에서 멈추기 때문에 애니메이션 없이 바로 보여줌
motionFeatures.catch(() => document.documentElement.classList.add('no-motion'))

export default function App() {
  return (
    // OS '동작 줄이기' 설정 따라감
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <LazyMotion features={() => motionFeatures} strict>
        <Header />
        <main className="mx-auto max-w-[1000px] px-5 pt-10 pb-20 sm:pt-20">
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <ScrollTopButton />
      </LazyMotion>
    </MotionConfig>
  )
}
