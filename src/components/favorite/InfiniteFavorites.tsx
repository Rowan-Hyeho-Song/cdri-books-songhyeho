import { useState } from 'react'

import { PAGE_SIZE, type Book } from '@/api/books'
import BookList from '@/components/book/BookList'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

export default function InfiniteFavorites({ books }: { books: Book[] }) {
  const [page, setPage] = useState(1)

  const visibleBooks = books.slice(0, page * PAGE_SIZE)
  const hasMore = visibleBooks.length < books.length

  const endRef = useInfiniteScroll({
    enabled: hasMore,
    onReachEnd: () => setPage(page + 1),
  })

  return (
    <>
      <BookList books={visibleBooks} hasMore={hasMore} />
      <div ref={endRef} />
    </>
  )
}
