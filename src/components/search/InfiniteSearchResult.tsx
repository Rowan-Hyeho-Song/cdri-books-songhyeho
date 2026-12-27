import BookListSkeleton from '@/components/book/BookListSkeleton'
import ErrorMessage from '@/components/common/ErrorMessage'
import SearchResult, {
  type SearchCondition,
} from '@/components/search/SearchResult'
import { useInfiniteBookSearch } from '@/hooks/useBookSearch'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

export default function InfiniteSearchResult({
  query,
  target,
}: SearchCondition) {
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
  } = useInfiniteBookSearch(query, target?.value)

  const endRef = useInfiniteScroll({
    enabled: hasNextPage && !isFetching && !isFetchNextPageError,
    onReachEnd: fetchNextPage,
  })

  return (
    <SearchResult
      query={query}
      target={target}
      books={data?.books ?? []}
      totalCount={data?.totalCount ?? 0}
      // 다음 목록 실패하면 갖고 있는 책은 다 보여줌
      hasMore={hasNextPage && !isFetchNextPageError}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => refetch()}
    >
      {isFetchingNextPage && <BookListSkeleton count={3} />}

      {isFetchNextPageError && !isFetchingNextPage && (
        <div className="mt-9">
          <ErrorMessage
            message="다음 목록을 불러오지 못했습니다."
            onRetry={() => fetchNextPage()}
          />
        </div>
      )}

      <div ref={endRef} />
    </SearchResult>
  )
}
