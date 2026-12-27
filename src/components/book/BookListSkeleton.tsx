import { LIST_STYLE } from '@/components/book/listStyle'
import { useViewOptionStore } from '@/stores/viewOptionStore'

interface BookListSkeletonProps {
  count: number
}

export default function BookListSkeleton({ count }: BookListSkeletonProps) {
  const viewMode = useViewOptionStore((state) => state.viewMode)

  return (
    <ul
      aria-label="도서 목록을 불러오는 중"
      className={`motion-safe:animate-pulse ${LIST_STYLE[viewMode]}`}
    >
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          {viewMode === 'card' ? <CardSkeleton /> : <SummarySkeleton />}
        </li>
      ))}
    </ul>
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
