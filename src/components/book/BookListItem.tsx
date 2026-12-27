import { memo, useState } from 'react'

import type { Book } from '@/api/books'
import chevronIcon from '@/assets/icons/chevron.svg'
import BookDetail from '@/components/book/BookDetail'
import BookSummary from '@/components/book/BookSummary'
import { Button } from '@/components/common/Button'

interface BookListItemProps {
  book: Book
}

function BookListItem({ book }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <article className="relative border-b border-divider">
      {isOpen ? <BookDetail book={book} /> : <BookSummary book={book} />}

      {/* 펼쳐도 버튼 위치가 같아서 밖으로 뺌 */}
      <Button
        variant="secondary"
        aria-expanded={isOpen}
        aria-label={`${book.title} 상세보기`}
        onClick={() => setIsOpen(!isOpen)}
        className="absolute right-0 bottom-4 w-[calc(50%-4px)] md:top-[26px] md:right-4 md:bottom-auto md:w-[115px]"
      >
        상세보기
        <img
          src={chevronIcon}
          alt=""
          className={`transition-transform ${isOpen ? '-rotate-90' : 'rotate-90'}`}
        />
      </Button>
    </article>
  )
}

// 목록 더 불러올 때 기존 아이템 리렌더 방지
export default memo(BookListItem)
