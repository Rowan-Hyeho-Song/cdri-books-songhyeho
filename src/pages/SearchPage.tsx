import CountText from '@/components/common/CountText'
import NoData from '@/components/common/NoData'

export default function SearchPage() {
  return (
    <>
      <h1 className="mb-5 text-title2 text-ink-title">도서 검색</h1>
      <CountText label="도서 검색 결과" count={0} />
      <div className="mt-30">
        <NoData message="검색어를 입력해 책을 찾아보세요." />
      </div>
    </>
  )
}
