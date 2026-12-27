import ViewModeToggle from '@/components/book/ViewModeToggle'
import CountText from '@/components/common/CountText'

interface BookListHeaderProps {
  label: string
  count: number
}

export default function BookListHeader({ label, count }: BookListHeaderProps) {
  return (
    <div className="flex h-6 items-center justify-between gap-3">
      <CountText label={label} count={count} />
      {count > 0 && (
        <div className="shrink-0">
          <ViewModeToggle />
        </div>
      )}
    </div>
  )
}
