import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_HISTORY = 8

interface SearchHistoryState {
  keywords: string[]
  addKeyword: (keyword: string) => void
  removeKeyword: (keyword: string) => void
  clearKeywords: () => void
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      keywords: [],
      // 이미 있는 검색어는 맨 위로 올리고, 8개 넘으면 오래된 것부터 삭제
      addKeyword: (keyword) =>
        set(({ keywords }) => ({
          keywords: [
            keyword,
            ...keywords.filter((item) => item !== keyword),
          ].slice(0, MAX_HISTORY),
        })),
      removeKeyword: (keyword) =>
        set(({ keywords }) => ({
          keywords: keywords.filter((item) => item !== keyword),
        })),
      clearKeywords: () => set({ keywords: [] }),
    }),
    { name: 'search-history' },
  ),
)
