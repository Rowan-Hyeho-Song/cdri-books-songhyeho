import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'

import { searchBooks, type BookSearchResponse } from '@/api/books'

const PAGE_SIZE = 10
const MAX_PAGE = 50 // API 최대치

function mergePages(data: InfiniteData<BookSearchResponse>) {
  return {
    books: data.pages.flatMap((page) => page.documents),
    totalCount: data.pages[0].meta.total_count,
  }
}

export function useBookSearch(query: string) {
  return useInfiniteQuery({
    queryKey: ['books', query],
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, page: pageParam, size: PAGE_SIZE, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageNumber) => {
      const isLastPage = lastPage.meta.is_end || lastPageNumber >= MAX_PAGE
      return isLastPage ? undefined : lastPageNumber + 1
    },
    select: mergePages,
    enabled: query !== '',
  })
}
