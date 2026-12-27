import { useSearchParams } from 'react-router'

import PageTitle from '@/components/common/PageTitle'
import SearchBox from '@/components/search/SearchBox'
import SearchResult from '@/components/search/SearchResult'

export default function SearchPage() {
  // 새로고침, 뒤로가기해도 검색어 남게 URL로 관리
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      <div className="mt-7 mb-6">
        {/* 뒤로가기하면 입력창 값도 같이 바뀌게 key로 초기화 */}
        <SearchBox
          key={query}
          initialKeyword={query}
          onSearch={(keyword) => setSearchParams({ query: keyword })}
          onReset={() => setSearchParams({})}
        />
      </div>
      <SearchResult query={query} />
    </>
  )
}
