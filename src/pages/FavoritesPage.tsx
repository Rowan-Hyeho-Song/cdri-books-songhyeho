import BookListHeader from '@/components/book/BookListHeader'
import NoData from '@/components/common/NoData'
import PageTitle from '@/components/common/PageTitle'
import InfiniteFavorites from '@/components/favorite/InfiniteFavorites'
import PagedFavorites from '@/components/favorite/PagedFavorites'
import { IS_PAGINATION } from '@/config'
import { useFavoriteStore } from '@/stores/favoriteStore'

const FavoriteList = IS_PAGINATION ? PagedFavorites : InfiniteFavorites

export default function FavoritesPage() {
  const favorites = useFavoriteStore((state) => state.favorites)

  return (
    <>
      <PageTitle>내가 찜한 책</PageTitle>
      <div className="sticky top-0 z-20 mt-1 mb-5 bg-white py-4">
        <BookListHeader label="찜한 책" count={favorites.length} />
      </div>

      {favorites.length > 0 ? (
        <FavoriteList books={favorites} />
      ) : (
        <div className="pt-21">
          <NoData message="찜한 책이 없습니다." />
        </div>
      )}
    </>
  )
}
