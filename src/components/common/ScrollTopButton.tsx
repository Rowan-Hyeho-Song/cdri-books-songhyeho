import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as motion from 'motion/react-m'
import { useEffect, useState } from 'react'

import chevronIcon from '@/assets/icons/chevron.svg'

export default function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const isReducedMotion = useReducedMotion()

  useEffect(() => {
    // 한 화면 넘게 내렸을 때만 노출
    const handleScroll = () => setIsVisible(window.scrollY > window.innerHeight)

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="맨 위로 가기"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          // PC는 목록(960px) 오른쪽 24px 옆, 자리 없으면 화면 끝에서 20px
          className="fixed right-[max(20px,calc(50%-552px))] bottom-5 z-30 flex size-12 items-center justify-center rounded-full bg-white shadow-[0_0_8px_rgb(0_0_0/0.25)] md:bottom-20"
        >
          <img src={chevronIcon} alt="" className="-rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
