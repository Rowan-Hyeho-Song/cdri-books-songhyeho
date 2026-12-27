import { IS_PAGINATION } from '@/config'
import { useViewOptionStore, type ViewMode } from '@/stores/viewOptionStore'

// 페이지네이션은 저장된 설정이 카드여도 리스트로만 표시
export function useViewMode(): ViewMode {
  const viewMode = useViewOptionStore((state) => state.viewMode)
  return IS_PAGINATION ? 'list' : viewMode
}
