import type { Book } from '@/api/books'
import heartIcon from '@/assets/icons/heart-gray.svg'
import HeartIcon from '@/components/book/HeartIcon'
import { Button } from '@/components/common/Button'
import { useFavorite } from '@/hooks/useFavorite'

interface FavoriteButtonProps {
  book: Book
}

export default function FavoriteButton({ book }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorite(book)

  return (
    <Button
      variant="outline"
      aria-pressed={isFavorite}
      onClick={toggle}
      className="w-full"
    >
      <span className="size-5">
        <HeartIcon outlineIcon={heartIcon} isFilled={isFavorite} />
      </span>
      {isFavorite ? '찜한 책' : '찜하기'}
    </Button>
  )
}
