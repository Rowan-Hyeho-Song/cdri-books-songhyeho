import {
  useInfiniteQuery,
  useQuery,
  type InfiniteData,
} from '@tanstack/react-query'

import {
  PAGE_SIZE,
  searchBooks,
  type BookSearchResponse,
  type SearchTarget,
} from '@/api/books'
import { removeDuplicateBooks } from '@/utils/books'

const MAX_PAGE = 50 // API 최대치

function mergePages(data: InfiniteData<BookSearchResponse>) {
  return {
    books: removeDuplicateBooks(data.pages.flatMap((page) => page.documents)),
    totalCount: data.pages[0].meta.total_count,
  }
}

// 무한 스크롤용
export function useInfiniteBookSearch(query: string, target?: SearchTarget) {
  return useInfiniteQuery({
    queryKey: ['books', query, target],
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, target, page: pageParam, size: PAGE_SIZE, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageNumber) => {
      const isLastPage = lastPage.meta.is_end || lastPageNumber >= MAX_PAGE
      return isLastPage ? undefined : lastPageNumber + 1
    },
    select: mergePages,
    enabled: query !== '',
  })
}

function toPage({ meta, documents }: BookSearchResponse) {
  // 총 개수가 많아도 pageable_count까지만 조회 가능
  const totalPages = Math.ceil(meta.pageable_count / PAGE_SIZE)

  return {
    books: removeDuplicateBooks(documents),
    totalCount: meta.total_count,
    totalPages: Math.min(totalPages, MAX_PAGE),
  }
}

// 페이지네이션용
export function usePagedBookSearch(
  query: string,
  target: SearchTarget | undefined,
  pageParam: number,
) {
  const page = Math.min(pageParam, MAX_PAGE)

  return useQuery({
    queryKey: ['books', query, target, page],
    queryFn: ({ signal }) =>
      searchBooks({ query, target, page, size: PAGE_SIZE, signal }),
    // 페이지만 바뀌면 불러오는 동안 총 개수랑 페이지 번호 유지
    placeholderData: (prevData, prevQuery) => {
      const [, prevKeyword, prevTarget] = prevQuery?.queryKey ?? []
      const isSameSearch = prevKeyword === query && prevTarget === target
      return isSameSearch ? prevData : undefined
    },
    select: toPage,
    enabled: query !== '',
  })
}
