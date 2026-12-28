import * as motion from 'motion/react-m'
import { useState } from 'react'

import type { Book } from '@/api/books'
import bookIcon from '@/assets/icon-book.webp?inline'
import CoverHeartButton from '@/components/book/CoverHeartButton'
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
  const [isBroken, setIsBroken] = useState(false)
  const isSmall = size === 'small'
  // 작은 표지랑 큰 표지 layoutId가 같아야 shared element 적용
  const layoutId = `cover-${book.url}`

  return (
    // 이동할 때 옆 책에 안 가리게 z-10
    <div className={`relative z-10 shrink-0 ${SIZE_STYLE[size]}`}>
      {book.thumbnail && !isBroken ? (
        <motion.img
          layoutId={layoutId}
          src={isSmall ? book.thumbnail : getOriginalCoverUrl(book.thumbnail)}
          alt={`${book.title} 표지`}
          loading="lazy"
          onError={() => setIsBroken(true)}
          // 원본 뜨기 전까지 썸네일 깔아둠
          style={{ backgroundImage: `url("${book.thumbnail}")` }}
          className="absolute inset-0 size-full bg-light-gray bg-cover bg-center object-cover"
        />
      ) : (
        <motion.div
          layoutId={layoutId}
          className="absolute inset-0 flex items-center justify-center bg-light-gray"
        >
          <img src={bookIcon} alt="표지 없음" className="w-1/2 opacity-60" />
        </motion.div>
      )}
      <CoverHeartButton book={book} isSmall={isSmall} />
    </div>
  )
}
