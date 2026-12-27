import Pagination from '@/components/common/Pagination'
import SearchResult, {
  type SearchCondition,
} from '@/components/search/SearchResult'
import { usePagedBookSearch } from '@/hooks/useBookSearch'
import { usePageParam } from '@/hooks/usePageParam'

export default function PagedSearchResult({ query, target }: SearchCondition) {
  const { page, setPage } = usePageParam()
  const { data, isLoading, isPlaceholderData, isError, refetch } =
    usePagedBookSearch(query, target?.value, page)

  const totalPages = data?.totalPages ?? 0

  return (
    <>
      <SearchResult
        // 페이지 바뀌면 펼친 상세 초기화
        key={page}
        query={query}
        target={target}
        books={data?.books ?? []}
        totalCount={data?.totalCount ?? 0}
        hasMore={false}
        isLoading={isLoading || isPlaceholderData}
        isError={isError}
        onRetry={() => refetch()}
      />
      <Pagination
        // 마지막보다 큰 페이지로 들어오면 API가 마지막 페이지를 줌
        page={Math.min(page, totalPages)}
        totalPages={totalPages}
        onChange={setPage}
      />
    </>
  )
}
