import { memo, useState } from 'react'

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
}

function BookListItem({ book, viewMode }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isClosedCard = viewMode === 'card' && !isOpen

  const renderContent = () => {
    if (isOpen) return <BookDetail book={book} />
    if (viewMode === 'card') return <BookCard book={book} />
    return <BookSummary book={book} />
  }

  return (
    <article
      className={`relative ${isClosedCard ? '' : 'border-b border-divider'}`}
    >
      {renderContent()}

      {/* 접었다 펴도 포커스 안 날아가게 밖으로 뺌 */}
      <Button
        variant="secondary"
        size={isClosedCard ? 'small' : 'large'}
        aria-expanded={isOpen}
        aria-label={`${book.title} 상세보기`}
        onClick={() => setIsOpen(!isOpen)}
        className={`absolute right-0 w-[calc(50%-4px)] ${
          isClosedCard
            ? 'bottom-0 px-0'
            : 'bottom-4 md:top-[26px] md:right-4 md:bottom-auto md:w-[115px]'
        }`}
      >
        상세보기
        <img
          src={chevronIcon}
          alt=""
          className={`transition-transform ${isOpen ? '-rotate-90' : 'rotate-90'} ${isClosedCard ? 'max-sm:hidden' : ''}`}
        />
      </Button>
    </article>
  )
}

// 목록 더 불러올 때 기존 아이템 리렌더 방지
export default memo(BookListItem)
