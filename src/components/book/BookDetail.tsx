import * as motion from 'motion/react-m'
import type { ReactNode } from 'react'

import type { Book } from '@/api/books'
import BookCover from '@/components/book/BookCover'
import BookTitle from '@/components/book/BookTitle'
import FavoriteButton from '@/components/book/FavoriteButton'
import { ButtonLink } from '@/components/common/Button'
import { formatPrice, getDisplayPrice, isDiscounted } from '@/utils/price'
import { decodeText } from '@/utils/text'

interface BookDetailProps {
  book: Book
}

export default function BookDetail({ book }: BookDetailProps) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-6 pt-6 pb-4 md:px-4 lg:min-h-[343px] lg:flex-nowrap lg:pb-10 lg:pl-[54px]">
      <BookCover book={book} size="large" />

      <div className="min-w-0 flex-1 basis-60 lg:max-w-[360px] lg:pt-5">
        <div className="md:pr-32 lg:pr-0">
          <BookTitle book={book} />
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="mt-4 text-body2 font-bold">책 소개</h3>
          <p className="mt-3 text-description break-words">
            {decodeText(book.contents) || '등록된 책 소개가 없습니다.'}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex w-full flex-col justify-end lg:ml-auto lg:w-60"
      >
        <dl className="mb-5 flex flex-col items-end gap-2 pr-1">
          {isDiscounted(book) ? (
            <>
              <PriceRow label="원가">
                <s className="font-light">{formatPrice(book.price)}</s>
              </PriceRow>
              <PriceRow label="할인가">{formatPrice(book.sale_price)}</PriceRow>
            </>
          ) : (
            <PriceRow label="원가">{getDisplayPrice(book)}</PriceRow>
          )}
        </dl>
        <div className="mb-2">
          <FavoriteButton book={book} />
        </div>
        <ButtonLink href={book.url} className="w-[calc(50%-4px)] md:w-full">
          구매하기
        </ButtonLink>
      </motion.div>
    </div>
  )
}

interface PriceRowProps {
  label: string
  children: ReactNode
}

function PriceRow({ label, children }: PriceRowProps) {
  return (
    <div className="flex items-center gap-2">
      <dt className="text-small text-ink-subtitle">{label}</dt>
      <dd className="text-title3">{children}</dd>
    </div>
  )
}
