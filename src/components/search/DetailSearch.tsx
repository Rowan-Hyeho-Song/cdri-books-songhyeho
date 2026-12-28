import { AnimatePresence } from 'motion/react'
import * as motion from 'motion/react-m'
import { useCallback, useRef, useState, type KeyboardEvent } from 'react'

import type { SearchTarget } from '@/api/books'
import { Button } from '@/components/common/Button'
import DetailSearchForm from '@/components/search/DetailSearchForm'
import { useDismiss } from '@/hooks/useDismiss'

interface DetailSearchProps {
  initialTarget?: SearchTarget
  initialKeyword: string
  onSearch: (keyword: string, target: SearchTarget) => void
}

export default function DetailSearch({
  initialTarget,
  initialKeyword,
  onSearch,
}: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const containerRef = useDismiss<HTMLDivElement>(isOpen, close)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleSearch = (keyword: string, target: SearchTarget) => {
    close()
    onSearch(keyword, target)
  }

  const handleClose = () => {
    close()
    buttonRef.current?.focus()
  }

  // 닫는 건 useDismiss가 하고, 여기서는 포커스만 버튼으로 돌려줌
  const handleKeyDown = (event: KeyboardEvent) => {
    if (isOpen && event.key === 'Escape') buttonRef.current?.focus()
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="flex-1 md:relative md:flex-none"
    >
      <Button
        ref={buttonRef}
        variant="outline"
        size="small"
        className="w-full"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        상세검색
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="상세검색"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            // 모바일은 화면 너비, PC는 버튼 가운데 맞춤
            className="absolute top-full left-0 mt-3.5 w-full rounded-lg bg-white shadow-[0_4px_14px_6px_rgb(151_151_151/0.15)] md:left-1/2 md:w-[360px] md:-translate-x-1/2"
          >
            {/* 열 때마다 새로 그려서 지금 검색 중인 조건으로 시작 */}
            <DetailSearchForm
              initialTarget={initialTarget}
              initialKeyword={initialKeyword}
              onSearch={handleSearch}
              onClose={handleClose}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
