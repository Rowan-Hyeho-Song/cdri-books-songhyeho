import type { Book } from '@/api/books'
import BookCover from '@/components/book/BookCover'
import BookTitle from '@/components/book/BookTitle'
import { ButtonLink } from '@/components/common/Button'
import { getDisplayPrice } from '@/utils/price'

interface BookSummaryProps {
  book: Book
}

export default function BookSummary({ book }: BookSummaryProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 py-4 md:min-h-[99px] md:flex-nowrap md:py-2 md:pr-[139px] md:pl-4 lg:gap-12 lg:pl-12">
      <BookCover book={book} size="small" />
      <div className="min-w-0 flex-1">
        <BookTitle book={book} />
      </div>
      <p className="shrink-0 text-title3 lg:mr-2">{getDisplayPrice(book)}</p>
      {/* 모바일은 버튼이 제목 줄로 안 올라가게 한 줄 다 차지 */}
      <div className="w-full md:w-auto">
        <ButtonLink href={book.url} className="w-[calc(50%-4px)] md:w-[115px]">
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}
