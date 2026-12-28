import * as motion from 'motion/react-m'

import closeIcon from '@/assets/icons/close.svg'

interface SearchHistoryProps {
  keywords: string[]
  onSelect: (keyword: string) => void
  onRemove: (keyword: string) => void
  onClear: () => void
}

export default function SearchHistory({
  keywords,
  onSelect,
  onRemove,
  onClear,
}: SearchHistoryProps) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-b-[25px]"
    >
      <div className="flex h-9 items-center justify-between pr-[25px] pl-[51px] text-body2">
        <p className="font-bold">최근 검색 기록</p>
        <button
          type="button"
          onClick={onClear}
          className="text-ink-subtitle transition-colors hover:text-ink"
        >
          전체 삭제
        </button>
      </div>

      <ul aria-label="최근 검색 기록" className="pb-4">
        {keywords.map((keyword) => (
          <li
            key={keyword}
            className="group flex h-10 items-center pr-[25px] transition-colors hover:bg-divider/60"
          >
            <button
              type="button"
              onClick={() => onSelect(keyword)}
              className="h-full min-w-0 flex-1 truncate pl-[51px] text-left text-caption text-ink-subtitle -outline-offset-2 transition-colors group-hover:text-ink"
            >
              {keyword}
            </button>
            <button
              type="button"
              aria-label={`${keyword} 검색 기록 삭제`}
              onClick={() => onRemove(keyword)}
              className="shrink-0"
            >
              <img src={closeIcon} alt="" />
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
