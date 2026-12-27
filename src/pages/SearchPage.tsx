import { useSearchParams } from 'react-router'

import { SEARCH_TARGETS, type SearchTarget } from '@/api/books'
import PageTitle from '@/components/common/PageTitle'
import DetailBadge from '@/components/search/DetailBadge'
import DetailSearch from '@/components/search/DetailSearch'
import InfiniteSearchResult from '@/components/search/InfiniteSearchResult'
import PagedSearchResult from '@/components/search/PagedSearchResult'
import SearchBox from '@/components/search/SearchBox'
import { IS_PAGINATION } from '@/config'

const SearchResult = IS_PAGINATION ? PagedSearchResult : InfiniteSearchResult

export default function SearchPage() {
  // 새로고침, 뒤로가기해도 검색어 남게 URL로 관리
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''
  // target 있으면 상세 검색, 없으면 전체 검색
  const target = SEARCH_TARGETS.find(
    ({ value }) => value === searchParams.get('target'),
  )

  // 파라미터를 통째로 바꿔서 전체 검색, 상세 검색 중 하나만 남음
  const changeSearch = (params: Record<string, string>) => {
    setSearchParams(params)
    // 스크롤 내린 상태에서 검색하면 결과 처음부터 보이게
    window.scrollTo(0, 0)
  }

  const handleDetailSearch = (keyword: string, newTarget: SearchTarget) =>
    changeSearch({ query: keyword, target: newTarget })

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      <div className="sticky top-0 z-30 mt-3 flex flex-col gap-2 bg-white py-4 md:flex-row md:items-center md:gap-4">
        {/* 뒤로가기하면 입력창 값도 같이 바뀌게 key로 초기화 */}
        <SearchBox
          key={`${target?.value}-${query}`}
          initialKeyword={target ? '' : query}
          onSearch={(keyword) => changeSearch({ query: keyword })}
          onReset={() => changeSearch({})}
        />
        <div className="relative flex min-w-0 gap-2">
          <DetailSearch
            initialTarget={target?.value}
            initialKeyword={target ? query : ''}
            onSearch={handleDetailSearch}
          />
          {target && (
            <DetailBadge
              label={`${target.label}: ${query}`}
              onRemove={() => changeSearch({})}
            />
          )}
        </div>
      </div>
      <SearchResult query={query} target={target} />
    </>
  )
}
