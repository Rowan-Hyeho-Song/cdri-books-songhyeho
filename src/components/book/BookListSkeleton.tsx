interface BookListSkeletonProps {
  count: number
}

// BookListItem이랑 높이 맞춰야 로딩 끝나고 안 튐
export default function BookListSkeleton({ count }: BookListSkeletonProps) {
  return (
    <ul
      aria-label="도서 목록을 불러오는 중"
      className="motion-safe:animate-pulse"
    >
      {Array.from({ length: count }, (_, index) => (
        <li
          key={index}
          className="flex flex-wrap items-center gap-4 border-b border-divider py-4 md:h-[100px] md:flex-nowrap md:px-4 md:py-0 lg:gap-12 lg:pl-12"
        >
          <div className="h-[68px] w-12 shrink-0 bg-light-gray" />
          <div className="h-5 flex-1 rounded bg-light-gray" />
          <div className="h-12 w-full rounded-lg bg-light-gray md:w-[115px] md:shrink-0" />
        </li>
      ))}
    </ul>
  )
}
