import { PAGE_SIZE, type Book } from '@/api/books'
import BookList from '@/components/book/BookList'
import Pagination from '@/components/common/Pagination'
import { usePageParam } from '@/hooks/usePageParam'

export default function PagedFavorites({ books }: { books: Book[] }) {
  const { page: pageParam, setPage } = usePageParam()

  const totalPages = Math.ceil(books.length / PAGE_SIZE)
  // 마지막 페이지 책을 다 찜 해제하면 앞 페이지로
  const page = Math.min(pageParam, totalPages)
  const visibleBooks = books.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <>
      <BookList key={page} books={visibleBooks} hasMore={false} />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </>
  )
}
