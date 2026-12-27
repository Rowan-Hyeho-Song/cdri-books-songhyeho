import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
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
          className="fixed right-5 bottom-5 z-30 flex size-12 items-center justify-center rounded-full bg-white shadow-[0_0_8px_rgb(0_0_0/0.25)]"
        >
          <img src={chevronIcon} alt="" className="-rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
