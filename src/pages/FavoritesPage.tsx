import { useState } from 'react'

import BookList from '@/components/book/BookList'
import BookListHeader from '@/components/book/BookListHeader'
import NoData from '@/components/common/NoData'
import PageTitle from '@/components/common/PageTitle'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useViewOptionStore } from '@/stores/viewOptionStore'

export default function FavoritesPage() {
  const favorites = useFavoriteStore((state) => state.favorites)
  const pageSize = useViewOptionStore((state) => state.pageSize)
  const [page, setPage] = useState(1)

  const visibleBooks = favorites.slice(0, page * pageSize)

  const endRef = useInfiniteScroll({
    enabled: visibleBooks.length < favorites.length,
    onReachEnd: () => setPage(page + 1),
  })

  return (
    <>
      <PageTitle>내가 찜한 책</PageTitle>
      <div className="sticky top-0 z-20 mt-1 mb-5 bg-white py-4">
        <BookListHeader label="찜한 책" count={favorites.length} />
      </div>

      {favorites.length > 0 ? (
        <BookList books={visibleBooks} />
      ) : (
        <div className="pt-21">
          <NoData message="찜한 책이 없습니다." />
        </div>
      )}

      <div ref={endRef} />
    </>
  )
}
