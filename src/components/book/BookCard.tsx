import type { Book } from '@/api/books'
import BookCover from '@/components/book/BookCover'
import BookTitle from '@/components/book/BookTitle'
import { ButtonLink } from '@/components/common/Button'
import { getDisplayPrice } from '@/utils/price'

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="flex flex-col">
      <BookCover book={book} size="card" />
      <div className="mt-3">
        <BookTitle book={book} isColumn />
      </div>
      <p className="mt-1 mb-3 text-title3">{getDisplayPrice(book)}</p>
      <ButtonLink
        href={book.url}
        size="small"
        className="w-[calc(50%-4px)] px-0"
      >
        구매하기
      </ButtonLink>
    </div>
  )
}
