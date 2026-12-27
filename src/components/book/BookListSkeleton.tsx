import { motion } from 'motion/react'

import { LIST_STYLE } from '@/components/book/listStyle'
import { useCardColumns } from '@/hooks/useCardColumns'
import { useViewOptionStore } from '@/stores/viewOptionStore'
import { getFullRowCount } from '@/utils/grid'

interface BookListSkeletonProps {
  count: number
}

export default function BookListSkeleton({ count }: BookListSkeletonProps) {
  const viewMode = useViewOptionStore((state) => state.viewMode)

  const columns = useCardColumns()
  const isCard = viewMode === 'card'

  // 카드는 최소 한 줄
  const visibleCount = isCard
    ? Math.max(getFullRowCount(count, columns), columns)
    : count

  return (
    // 150ms 안에 불러오면 스켈레톤 안 보임
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15, duration: 0.2 }}
    >
      <ul
        aria-label="도서 목록을 불러오는 중"
        className={`motion-safe:animate-pulse ${LIST_STYLE[viewMode]}`}
      >
        {Array.from({ length: visibleCount }, (_, index) => (
          <li key={index}>{isCard ? <CardSkeleton /> : <SummarySkeleton />}</li>
        ))}
      </ul>
    </motion.div>
  )
}

// 실제 아이템이랑 높이 맞춰야 로딩 끝나고 안 튐
function SummarySkeleton() {
  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-divider py-4 md:h-[100px] md:flex-nowrap md:px-4 md:py-0 lg:gap-12 lg:pl-12">
      <div className="h-[68px] w-12 shrink-0 bg-light-gray" />
      <div className="h-5 flex-1 rounded bg-light-gray" />
      <div className="h-12 w-full rounded-lg bg-light-gray md:w-[115px] md:shrink-0" />
    </div>
  )
}

function CardSkeleton() {
  return (
    <div>
      <div className="aspect-3/4 bg-light-gray" />
      <div className="mt-3 h-12 rounded bg-light-gray" />
      <div className="mt-1 mb-3 h-[26px] w-1/2 rounded bg-light-gray" />
      <div className="h-9 rounded-lg bg-light-gray" />
    </div>
  )
}
