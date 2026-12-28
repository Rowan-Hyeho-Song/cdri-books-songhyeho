import * as motion from 'motion/react-m'

import type { Book } from '@/api/books'

interface BookTitleProps {
  book: Book
}

export default function BookTitle({ book }: BookTitleProps) {
  const authors = book.authors.join(', ')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-w-0 break-words"
    >
      <h2 className="line-clamp-2 text-title3" title={book.title}>
        {book.title}
      </h2>
      <p
        className="line-clamp-2 min-h-[22px] text-body2 text-ink-secondary"
        title={authors}
      >
        {authors}
      </p>
    </motion.div>
  )
}
