import { PAGE_SIZE, type SearchTarget } from '@/api/books'
import BookList from '@/components/book/BookList'
import BookListHeader from '@/components/book/BookListHeader'
import BookListSkeleton from '@/components/book/BookListSkeleton'
import ErrorMessage from '@/components/common/ErrorMessage'
import NoData from '@/components/common/NoData'
import { useBookSearch } from '@/hooks/useBookSearch'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

interface SearchResultProps {
  query: string
  target?: { value: SearchTarget; label: string }
}

// 입력창을 지워도 어떤 검색 결과인지 보이게
function getResultLabel({ query, target }: SearchResultProps) {
  if (!query) return '도서 검색 결과'
  if (!target) return `"${query}" 검색 결과`
  return `${target.label} "${query}" 검색 결과`
}

export default function SearchResult({ query, target }: SearchResultProps) {
  const {
    data,
    isLoading,
    isError,
    refetch,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useBookSearch(query, target?.value)

  const endRef = useInfiniteScroll({
    enabled: hasNextPage && !isFetching && !isFetchNextPageError,
    onReachEnd: fetchNextPage,
  })

  const books = data?.books ?? []

  const renderContent = () => {
    if (isLoading) return <BookListSkeleton count={PAGE_SIZE} />

    if (books.length > 0) {
      return (
        <BookList
          books={books}
          // 다음 목록 실패하면 갖고 있는 책은 다 보여줌
          hasMore={hasNextPage && !isFetchNextPageError}
        />
      )
    }

    if (isError) {
      return (
        <ErrorMessage
          message="도서를 불러오지 못했습니다."
          onRetry={() => refetch()}
        />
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
          count={data?.totalCount ?? 0}
        />
      </div>

      <div className="mt-5">
        {renderContent()}
        {isFetchingNextPage && <BookListSkeleton count={3} />}
      </div>

      {isFetchNextPageError && !isFetchingNextPage && (
        <div className="mt-9">
          <ErrorMessage
            message="다음 목록을 불러오지 못했습니다."
            onRetry={() => fetchNextPage()}
          />
        </div>
      )}

      <div ref={endRef} />
    </section>
  )
}
