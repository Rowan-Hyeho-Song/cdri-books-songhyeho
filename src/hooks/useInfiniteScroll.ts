import { useEffect, useRef } from 'react'

interface UseInfiniteScrollParams {
  enabled: boolean
  onReachEnd: () => void
}

export function useInfiniteScroll({
  enabled,
  onReachEnd,
}: UseInfiniteScrollParams) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled || !endRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        // 빠르게 스크롤하면 여러 개가 한 번에 와서 마지막 상태로 판단
        if (entries.at(-1)?.isIntersecting) onReachEnd()
      },
      { rootMargin: '200px' }, // 바닥 닿기 전에 미리 호출
    )
    observer.observe(endRef.current)

    return () => observer.disconnect()
  }, [enabled, onReachEnd])

  return endRef
}
