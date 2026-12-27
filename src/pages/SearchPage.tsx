import { useSearchParams } from 'react-router'

import PageTitle from '@/components/common/PageTitle'
import SearchBox from '@/components/search/SearchBox'
import SearchResult from '@/components/search/SearchResult'

export default function SearchPage() {
  // 새로고침, 뒤로가기해도 검색어 남게 URL로 관리
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''

  const handleSearch = (keyword: string) => {
    setSearchParams({ query: keyword })
    // 스크롤 내린 상태에서 검색하면 결과 처음부터 보이게
    window.scrollTo(0, 0)
  }

  const handleReset = () => {
    setSearchParams({})
    window.scrollTo(0, 0)
  }

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      <div className="sticky top-0 z-30 mt-3 bg-white py-4">
        {/* 뒤로가기하면 입력창 값도 같이 바뀌게 key로 초기화 */}
        <SearchBox
          key={query}
          initialKeyword={query}
          onSearch={handleSearch}
          onReset={handleReset}
        />
      </div>
      <SearchResult query={query} />
    </>
  )
}
