import type { Book } from '@/api/books'

// 카카오 검색 결과에 같은 책이 두 번 들어있는 경우가 있어서 먼저 나온 책만 남김
export function removeDuplicateBooks(books: Book[]) {
  const urls = new Set<string>()

  return books.filter(({ url }) => {
    if (urls.has(url)) return false
    urls.add(url)
    return true
  })
}
