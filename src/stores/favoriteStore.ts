import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Book } from '@/api/books'

interface FavoriteState {
  favorites: Book[]
  toggleFavorite: (book: Book) => void
}

// 찜한 시점의 책 정보를 통째로 저장 (API 결과랑 달라질 수 있음)
export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (book) =>
        set(({ favorites }) => {
          const isFavorite = favorites.some(({ isbn }) => isbn === book.isbn)

          return {
            favorites: isFavorite
              ? favorites.filter(({ isbn }) => isbn !== book.isbn)
              : [book, ...favorites],
          }
        }),
    }),
    { name: 'favorites' },
  ),
)
