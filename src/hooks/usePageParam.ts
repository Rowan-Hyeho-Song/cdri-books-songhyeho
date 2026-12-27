import { useSearchParams } from 'react-router'

// 새로고침, 뒤로가기해도 보던 페이지 남게 URL로 관리
export function usePageParam() {
  const [searchParams, setSearchParams] = useSearchParams()

  // 숫자가 아니거나 1보다 작으면 1페이지
  const page = Math.max(Math.trunc(Number(searchParams.get('page'))) || 1, 1)

  const setPage = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', String(newPage))
      return prev
    })
    window.scrollTo(0, 0)
  }

  return { page, setPage }
}
