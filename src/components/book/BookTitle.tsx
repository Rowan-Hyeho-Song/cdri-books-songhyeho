import { motion } from 'motion/react'

import type { Book } from '@/api/books'

interface BookTitleProps {
  book: Book
}

export default function BookTitle({ book }: BookTitleProps) {
  return (
    <motion.div
      layoutId={`title-${book.isbn}`}
      layout="position"
      className="flex min-w-0 flex-col lg:flex-row lg:items-center lg:gap-4"
    >
      <h2 className="truncate text-title3" title={book.title}>
        {book.title}
      </h2>
      <p className="truncate text-body2 text-ink-secondary lg:max-w-[40%] lg:shrink-0">
        {book.authors.join(', ')}
      </p>
    </motion.div>
  )
}
