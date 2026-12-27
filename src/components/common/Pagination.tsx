import chevronDoubleIcon from '@/assets/icons/chevron-double.svg'
import chevronIcon from '@/assets/icons/chevron.svg'

const VISIBLE_COUNT = 5

// 좁은 화면에서는 한 줄에 맞게 버튼 너비가 줄어듦
const BUTTON_STYLE =
  'flex h-9 w-9 min-w-0 items-center justify-center rounded-lg text-body2 transition'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

// 현재 페이지가 가운데 오게 5개씩
function getVisiblePages(page: number, totalPages: number) {
  const lastStart = Math.max(totalPages - VISIBLE_COUNT + 1, 1)
  const start = Math.min(Math.max(page - 2, 1), lastStart)
  const count = Math.min(totalPages, VISIBLE_COUNT)

  return Array.from({ length: count }, (_, index) => start + index)
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const isFirst = page === 1
  const isLast = page === totalPages

  return (
    <nav aria-label="페이지 이동" className="mt-10 flex justify-center gap-1">
      <ArrowButton
        label="맨 앞 페이지"
        icon={chevronDoubleIcon}
        isLeft
        disabled={isFirst}
        onClick={() => onChange(1)}
      />
      <ArrowButton
        label="이전 페이지"
        icon={chevronIcon}
        isLeft
        disabled={isFirst}
        onClick={() => onChange(page - 1)}
      />

      {getVisiblePages(page, totalPages).map((item) => (
        <button
          key={item}
          type="button"
          aria-label={`${item}페이지`}
          aria-current={item === page ? 'page' : undefined}
          onClick={() => onChange(item)}
          className={`${BUTTON_STYLE} ${item === page ? 'bg-primary text-white' : 'text-ink-secondary hover:bg-light-gray'}`}
        >
          {item}
        </button>
      ))}

      <ArrowButton
        label="다음 페이지"
        icon={chevronIcon}
        disabled={isLast}
        onClick={() => onChange(page + 1)}
      />
      <ArrowButton
        label="맨 뒤 페이지"
        icon={chevronDoubleIcon}
        disabled={isLast}
        onClick={() => onChange(totalPages)}
      />
    </nav>
  )
}

interface ArrowButtonProps {
  label: string
  icon: string
  isLeft?: boolean
  disabled: boolean
  onClick: () => void
}

function ArrowButton({
  label,
  icon,
  isLeft = false,
  disabled,
  onClick,
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`${BUTTON_STYLE} enabled:hover:bg-light-gray disabled:opacity-40`}
    >
      <img src={icon} alt="" className={isLeft ? 'rotate-180' : ''} />
    </button>
  )
}
