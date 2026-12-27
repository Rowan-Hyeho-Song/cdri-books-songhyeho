import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useCallback, useState } from 'react'

import type { Book } from '@/api/books'
import BookListItem from '@/components/book/BookListItem'
import { LIST_STYLE } from '@/components/book/listStyle'
import { useCardColumns } from '@/hooks/useCardColumns'
import { useViewOptionStore } from '@/stores/viewOptionStore'
import { getFullRowCount } from '@/utils/grid'

const MAX_STAGGER_COUNT = 10

interface BookListProps {
  books: Book[]
  hasMore: boolean
}

export default function BookList({ books, hasMore }: BookListProps) {
  const viewMode = useViewOptionStore((state) => state.viewMode)
  const columns = useCardColumns()
  const [openIsbns, setOpenIsbns] = useState<string[]>([])

  const toggleOpen = useCallback((isbn: string) => {
    setOpenIsbns((prev) =>
      prev.includes(isbn)
        ? prev.filter((item) => item !== isbn)
        : [...prev, isbn],
    )
  }, [])

  const getVisibleBooks = () => {
    if (viewMode === 'list' || !hasMore) return books

    const openCount = books.filter(({ isbn }) =>
      openIsbns.includes(isbn),
    ).length

    // 줄 못 채운 책은 다음 목록이랑 같이 보여줌
    return books.slice(0, getFullRowCount(books.length, columns, openCount))
  }

  const visibleBooks = getVisibleBooks()

  // 이번에 추가된 책이 몇 번째부터인지 기억
  const [added, setAdded] = useState({ start: 0, end: visibleBooks.length })

  if (added.end !== visibleBooks.length) {
    setAdded({ start: added.end, end: visibleBooks.length })
  }

  // 새로 추가된 책만 순서대로 나오게, 많이 불러와도 0.4초는 안 넘김
  const getDelay = (index: number) => {
    const addedIndex = Math.max(index - added.start, 0)
    return Math.min(addedIndex, MAX_STAGGER_COUNT) * 0.04
  }

  return (
    // 하나 펼치면 아래 책들도 같이 밀리게 묶음
    <LayoutGroup>
      <ul className={`relative ${LIST_STYLE[viewMode]}`}>
        {/* 찜 해제하면 바로 빠지고 아래 책들이 올라옴 */}
        <AnimatePresence mode="popLayout">
          {visibleBooks.map((book, index) => (
            <motion.li
              key={book.isbn}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ delay: getDelay(index) }}
              // 카드 보기에서 펼친 책은 한 줄 다 차지
              className="min-w-0 has-aria-expanded:col-span-full"
            >
              <BookListItem
                book={book}
                viewMode={viewMode}
                isOpen={openIsbns.includes(book.isbn)}
                onToggle={toggleOpen}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </LayoutGroup>
  )
}
