import { motion } from 'motion/react'

import type { Book } from '@/api/books'
import bookIcon from '@/assets/icon-book.png'
import { getOriginalCoverUrl } from '@/utils/cover'

const SIZE_STYLE = {
  small: 'h-[68px] w-12',
  card: 'aspect-3/4 w-full',
  large: 'h-[200px] w-[150px] lg:h-[280px] lg:w-[210px]',
}

interface BookCoverProps {
  book: Book
  size: keyof typeof SIZE_STYLE
}

export default function BookCover({ book, size }: BookCoverProps) {
  // 작은 표지랑 큰 표지 layoutId가 같아야 shared element 적용
  const layoutId = `cover-${book.isbn}`

  if (!book.thumbnail) {
    return (
      <motion.div
        layoutId={layoutId}
        className={`flex shrink-0 items-center justify-center bg-light-gray ${SIZE_STYLE[size]}`}
      >
        <img src={bookIcon} alt="표지 없음" className="w-1/2 opacity-60" />
      </motion.div>
    )
  }

  return (
    <motion.img
      layoutId={layoutId}
      src={
        size === 'small' ? book.thumbnail : getOriginalCoverUrl(book.thumbnail)
      }
      alt={`${book.title} 표지`}
      loading="lazy"
      // 원본 뜨기 전까지 썸네일 깔아둠
      style={{ backgroundImage: `url("${book.thumbnail}")` }}
      className={`shrink-0 bg-light-gray bg-cover bg-center object-cover ${SIZE_STYLE[size]}`}
    />
  )
}
