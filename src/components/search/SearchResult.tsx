import type { ReactNode } from 'react'

import { PAGE_SIZE, type Book, type SearchTarget } from '@/api/books'
import BookList from '@/components/book/BookList'
import BookListHeader from '@/components/book/BookListHeader'
import BookListSkeleton from '@/components/book/BookListSkeleton'
import ErrorMessage from '@/components/common/ErrorMessage'
import NoData from '@/components/common/NoData'

export interface SearchCondition {
  query: string
  target?: { value: SearchTarget; label: string }
}

interface SearchResultProps extends SearchCondition {
  books: Book[]
  totalCount: number
  hasMore: boolean
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  children?: ReactNode
}

// 입력창을 지워도 어떤 검색 결과인지 보이게
function getResultLabel({ query, target }: SearchCondition) {
  if (!query) return '도서 검색 결과'
  if (!target) return `"${query}" 검색 결과`
  return `${target.label} "${query}" 검색 결과`
}

// 무한 스크롤, 페이지네이션 공용 화면
export default function SearchResult({
  query,
  target,
  books,
  totalCount,
  hasMore,
  isLoading,
  isError,
  onRetry,
  children,
}: SearchResultProps) {
  const renderContent = () => {
    if (isLoading) return <BookListSkeleton count={PAGE_SIZE} />

    if (books.length > 0) return <BookList books={books} hasMore={hasMore} />

    if (isError) {
      return (
        <ErrorMessage message="도서를 불러오지 못했습니다." onRetry={onRetry} />
      )
    }

    return (
      <div className="pt-21">
        <NoData
          message={
            query
              ? '검색된 결과가 없습니다.'
              : '검색어를 입력해 책을 찾아보세요.'
          }
        />
      </div>
    )
  }

  return (
    <section>
      {/* 고정된 검색창(모바일 126px, PC 82px) 바로 아래에 고정 */}
      <div className="sticky top-[126px] z-20 bg-white pt-2 pb-4 md:top-[82px]">
        <BookListHeader
          label={getResultLabel({ query, target })}
          count={totalCount}
        />
      </div>

      <div className="mt-5">{renderContent()}</div>

      {children}
    </section>
  )
}
