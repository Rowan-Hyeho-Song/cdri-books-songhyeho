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
      ([entry]) => {
        if (entry.isIntersecting) onReachEnd()
      },
      { rootMargin: '200px' }, // 바닥 닿기 전에 미리 호출
    )
    observer.observe(endRef.current)

    return () => observer.disconnect()
  }, [enabled, onReachEnd])

  return endRef
}
