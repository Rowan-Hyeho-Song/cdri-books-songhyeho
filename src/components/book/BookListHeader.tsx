import ViewModeToggle from '@/components/book/ViewModeToggle'
import CountText from '@/components/common/CountText'
import Select from '@/components/common/Select'
import { useViewOptionStore } from '@/stores/viewOptionStore'

const PAGE_SIZE_OPTIONS = [
  { value: 10, label: '10개씩' },
  { value: 20, label: '20개씩' },
  { value: 30, label: '30개씩' },
  { value: 50, label: '50개씩' },
]

interface BookListHeaderProps {
  label: string
  count: number
}

export default function BookListHeader({ label, count }: BookListHeaderProps) {
  const pageSize = useViewOptionStore((state) => state.pageSize)
  const setPageSize = useViewOptionStore((state) => state.setPageSize)

  return (
    <div className="flex flex-wrap items-center justify-between gap-y-3 sm:h-6 sm:flex-nowrap">
      <CountText label={label} count={count} />

      {count > 0 && (
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Select
            label="한 번에 볼 개수"
            options={PAGE_SIZE_OPTIONS}
            value={pageSize}
            onChange={setPageSize}
          />
          <ViewModeToggle />
        </div>
      )}
    </div>
  )
}
