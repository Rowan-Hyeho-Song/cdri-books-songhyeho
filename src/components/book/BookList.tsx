import { AnimatePresence, LayoutGroup, motion } from 'motion/react'

import type { Book } from '@/api/books'
import BookListItem from '@/components/book/BookListItem'
import { LIST_STYLE } from '@/components/book/listStyle'
import { useViewOptionStore } from '@/stores/viewOptionStore'

const MAX_STAGGER_COUNT = 10

interface BookListProps {
  books: Book[]
}

export default function BookList({ books }: BookListProps) {
  const viewMode = useViewOptionStore((state) => state.viewMode)
  const pageSize = useViewOptionStore((state) => state.pageSize)

  // 위에서부터 순서대로 나오게, 많이 불러와도 0.4초는 안 넘김
  const getDelay = (index: number) =>
    Math.min(index % pageSize, MAX_STAGGER_COUNT) * 0.04

  return (
    // 하나 펼치면 아래 책들도 같이 밀리게 묶음
    <LayoutGroup>
      <ul className={`relative ${LIST_STYLE[viewMode]}`}>
        {/* 찜 해제하면 바로 빠지고 아래 책들이 올라옴 */}
        <AnimatePresence mode="popLayout">
          {books.map((book, index) => (
            <motion.li
              key={book.isbn}
              layout="position"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{
                delay: getDelay(index),
                layout: { duration: 0.3, ease: 'easeOut' },
              }}
              // 카드 보기에서 펼친 책은 한 줄 다 차지
              className="min-w-0 bg-white has-aria-expanded:col-span-full"
            >
              <BookListItem book={book} viewMode={viewMode} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </LayoutGroup>
  )
}
