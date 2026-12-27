import { motion } from 'motion/react'

import closeIcon from '@/assets/icons/close.svg'

interface SearchHistoryProps {
  keywords: string[]
  onSelect: (keyword: string) => void
  onRemove: (keyword: string) => void
}

export default function SearchHistory({
  keywords,
  onSelect,
  onRemove,
}: SearchHistoryProps) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-b-[25px]"
    >
      <ul aria-label="최근 검색어" className="pt-[7px] pb-4">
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
