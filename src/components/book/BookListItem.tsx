import * as motion from 'motion/react-m'
import { memo, useRef } from 'react'
import { flushSync } from 'react-dom'

import type { Book } from '@/api/books'
import chevronIcon from '@/assets/icons/chevron.svg'
import BookCard from '@/components/book/BookCard'
import BookDetail from '@/components/book/BookDetail'
import BookSummary from '@/components/book/BookSummary'
import { Button } from '@/components/common/Button'
import type { ViewMode } from '@/stores/viewOptionStore'

interface BookListItemProps {
  book: Book
  viewMode: ViewMode
  isOpen: boolean
  onToggle: (url: string) => void
}

function BookListItem({ book, viewMode, isOpen, onToggle }: BookListItemProps) {
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isClosedCard = viewMode === 'card' && !isOpen

  const handleToggle = () => {
    // 새로 그려진 버튼으로 포커스 옮김
    flushSync(() => onToggle(book.url))
    toggleRef.current?.focus({ preventScroll: true })
  }

  const getArticleStyle = () => {
    if (isClosedCard) return 'h-full'
    if (viewMode === 'list') return 'border-b border-divider'

    // 카드 보기에서 첫 책을 펼치면 위쪽 선도 표시
    return 'border-b border-divider in-[li:first-child]:border-t'
  }

  const getButtonStyle = () => {
    if (isClosedCard) return 'bottom-0 px-0'

    // 리스트는 제목 두 줄 돼도 가운데, 상세보기는 위쪽 고정
    const top = isOpen ? 'md:top-[26px]' : 'md:top-1/2 md:-translate-y-1/2'
    return `bottom-4 md:right-4 md:bottom-auto md:w-[115px] ${top}`
  }

  const renderContent = () => {
    if (isOpen) return <BookDetail book={book} />
    if (viewMode === 'card') return <BookCard book={book} />
    return <BookSummary book={book} />
  }

  return (
    <motion.article
      // 모양 바뀌면 새로 그려서 표지만 이동, 그대로인 책은 옆으로 밀리기만 함
      key={isOpen ? 'detail' : viewMode}
      layout="position"
      className={`relative bg-white ${getArticleStyle()}`}
    >
      {renderContent()}

      <Button
        ref={toggleRef}
        variant="secondary"
        size={isClosedCard ? 'small' : 'large'}
        aria-expanded={isOpen}
        aria-label={`${book.title} 상세보기`}
        onClick={handleToggle}
        className={`absolute right-0 w-[calc(50%-4px)] ${getButtonStyle()}`}
      >
        상세보기
        <img
          src={chevronIcon}
          alt=""
          // 돌리면 가로로 길어져서 정사각형으로, 한글이 살짝 아래에 있어서 1px 내림
          className={`size-3.5 shrink-0 translate-y-px object-contain transition-transform ${isOpen ? '-rotate-90' : 'rotate-90'} ${isClosedCard ? 'max-sm:hidden' : ''}`}
        />
      </Button>
    </motion.article>
  )
}

// 목록 더 불러올 때 기존 아이템 리렌더 방지
export default memo(BookListItem)
