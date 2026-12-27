import { useState } from 'react'

import { PAGE_SIZE } from '@/api/books'
import BookList from '@/components/book/BookList'
import BookListHeader from '@/components/book/BookListHeader'
import NoData from '@/components/common/NoData'
import PageTitle from '@/components/common/PageTitle'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { useFavoriteStore } from '@/stores/favoriteStore'

export default function FavoritesPage() {
  const favorites = useFavoriteStore((state) => state.favorites)
  const [page, setPage] = useState(1)

  const visibleBooks = favorites.slice(0, page * PAGE_SIZE)
  const hasMore = visibleBooks.length < favorites.length

  const endRef = useInfiniteScroll({
    enabled: hasMore,
    onReachEnd: () => setPage(page + 1),
  })

  return (
    <>
      <PageTitle>내가 찜한 책</PageTitle>
      <div className="sticky top-0 z-20 mt-1 mb-5 bg-white py-4">
        <BookListHeader label="찜한 책" count={favorites.length} />
      </div>

      {favorites.length > 0 ? (
        <BookList books={visibleBooks} hasMore={hasMore} />
      ) : (
        <div className="pt-21">
          <NoData message="찜한 책이 없습니다." />
        </div>
      )}

      <div ref={endRef} />
    </>
  )
}
