import * as motion from 'motion/react-m'

import type { Book } from '@/api/books'
import heartIcon from '@/assets/icons/heart-white.svg'
import HeartIcon from '@/components/book/HeartIcon'
import { useFavorite } from '@/hooks/useFavorite'

interface CoverHeartButtonProps {
  book: Book
  isSmall: boolean
}

export default function CoverHeartButton({
  book,
  isSmall,
}: CoverHeartButtonProps) {
  const { isFavorite, toggle } = useFavorite(book)

  return (
    <motion.button
      layoutId={`heart-${book.url}`}
      type="button"
      aria-label={`${book.title} 찜하기`}
      aria-pressed={isFavorite}
      onClick={toggle}
      // 하트가 작아서 before로 누르는 영역만 넓힘, 흰 표지에서도 보이게 그림자 추가
      className={`absolute drop-shadow-[0_0_1px_rgb(0_0_0/0.6)] before:absolute before:-inset-2 ${
        isSmall ? 'top-0 right-0 size-4' : 'top-2 right-2 size-6'
      }`}
    >
      <HeartIcon outlineIcon={heartIcon} isFilled={isFavorite} />
    </motion.button>
  )
}
