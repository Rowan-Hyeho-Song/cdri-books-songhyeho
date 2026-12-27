import type { Book } from '@/api/books'
import { useFavoriteStore } from '@/stores/favoriteStore'

export function useFavorite(book: Book) {
  const isFavorite = useFavoriteStore((state) =>
    state.favorites.some(({ url }) => url === book.url),
  )
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite)

  return { isFavorite, toggle: () => toggleFavorite(book) }
}
