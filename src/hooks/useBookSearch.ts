import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'

import { searchBooks, type BookSearchResponse } from '@/api/books'

const MAX_PAGE = 50 // API 최대치

function mergePages(data: InfiniteData<BookSearchResponse>) {
  return {
    books: data.pages.flatMap((page) => page.documents),
    totalCount: data.pages[0].meta.total_count,
  }
}

export function useBookSearch(query: string, pageSize: number) {
  return useInfiniteQuery({
    queryKey: ['books', query, pageSize],
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, page: pageParam, size: pageSize, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageNumber) => {
      const isLastPage = lastPage.meta.is_end || lastPageNumber >= MAX_PAGE
      return isLastPage ? undefined : lastPageNumber + 1
    },
    select: mergePages,
    // 개수만 바꿨을 때는 새 목록 올 때까지 기존 목록 유지
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[1] === query ? previousData : undefined,
    enabled: query !== '',
  })
}
