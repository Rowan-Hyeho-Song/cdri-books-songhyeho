import ViewModeToggle from '@/components/book/ViewModeToggle'
import CountText from '@/components/common/CountText'
import { IS_PAGINATION } from '@/config'

interface BookListHeaderProps {
  label: string
  count: number
}

export default function BookListHeader({ label, count }: BookListHeaderProps) {
  return (
    <div className="flex h-6 items-center justify-between gap-3">
      <CountText label={label} count={count} />
      {/* 페이지네이션은 리스트 보기만 지원 */}
      {!IS_PAGINATION && count > 0 && (
        <div className="shrink-0">
          <ViewModeToggle />
        </div>
      )}
    </div>
  )
}
