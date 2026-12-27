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
    <div className="flex h-full flex-col">
      <BookCover book={book} size="card" />
      <div className="mt-3">
        <BookTitle book={book} />
      </div>
      {/* 제목 줄 수 달라도 옆 카드랑 버튼 높이 맞게 아래로 붙임 */}
      <p className="mt-auto pt-1 pb-3 text-title3">{getDisplayPrice(book)}</p>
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
