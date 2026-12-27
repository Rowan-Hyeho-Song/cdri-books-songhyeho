import { useFavoriteStore } from '@/stores/favoriteStore'
import { useSearchHistoryStore } from '@/stores/searchHistoryStore'

// 다른 탭에서 바꾼 찜, 검색 기록 가져오기 (안 하면 나중에 누른 탭이 덮어씀)
export function syncTabs() {
  window.addEventListener('storage', () => {
    useFavoriteStore.persist.rehydrate()
    useSearchHistoryStore.persist.rehydrate()
  })
}
