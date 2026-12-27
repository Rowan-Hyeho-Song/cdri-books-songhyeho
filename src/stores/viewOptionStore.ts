import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ViewMode = 'list' | 'card'

interface ViewOptionState {
  viewMode: ViewMode
  pageSize: number
  setViewMode: (viewMode: ViewMode) => void
  setPageSize: (pageSize: number) => void
}

// 검색, 찜 목록에서 같이 쓰고 껐다 켜도 유지되게 localStorage에 저장
export const useViewOptionStore = create<ViewOptionState>()(
  persist(
    (set) => ({
      viewMode: 'list',
      pageSize: 10,
      setViewMode: (viewMode) => set({ viewMode }),
      setPageSize: (pageSize) => set({ pageSize }),
    }),
    { name: 'view-option' },
  ),
)
