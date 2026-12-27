import closeIcon from '@/assets/icons/close-small.svg'

interface DetailBadgeProps {
  label: string
  onRemove: () => void
}

export default function DetailBadge({ label, onRemove }: DetailBadgeProps) {
  return (
    <div className="flex h-9 max-w-[70%] min-w-0 items-center gap-1.5 rounded-lg bg-primary pr-2 pl-3 text-body2 text-white md:max-w-none">
      <span title={label} className="truncate">
        {label}
      </span>
      <button
        type="button"
        aria-label="상세 검색 해제"
        onClick={onRemove}
        className="relative flex size-5 shrink-0 items-center justify-center before:absolute before:-inset-2"
      >
        {/* 회색 아이콘을 흰색으로 */}
        <img src={closeIcon} alt="" className="brightness-0 invert" />
      </button>
    </div>
  )
}
