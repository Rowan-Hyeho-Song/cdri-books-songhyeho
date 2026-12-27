import { LayoutGroup, motion } from 'motion/react'

import type { Book } from '@/api/books'
import BookListItem from '@/components/book/BookListItem'

const ANIMATION_GROUP_SIZE = 10

interface BookListProps {
  books: Book[]
}

export default function BookList({ books }: BookListProps) {
  return (
    // 하나 펼치면 아래 책들도 같이 밀리게 묶음
    <LayoutGroup>
      <ul>
        {books.map((book, index) => (
          <motion.li
            key={book.isbn}
            layout="position"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            // 위에서부터 순서대로 나오게
            transition={{
              delay: (index % ANIMATION_GROUP_SIZE) * 0.04,
              layout: { duration: 0.3, ease: 'easeOut' },
            }}
            className="bg-white"
          >
            <BookListItem book={book} />
          </motion.li>
        ))}
      </ul>
    </LayoutGroup>
  )
}
