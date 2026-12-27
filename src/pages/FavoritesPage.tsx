import CountText from '@/components/common/CountText'
import NoData from '@/components/common/NoData'
import PageTitle from '@/components/common/PageTitle'

export default function FavoritesPage() {
  return (
    <>
      <PageTitle>내가 찜한 책</PageTitle>
      <div className="mt-5">
        <CountText label="찜한 책" count={0} />
      </div>
      <div className="mt-30">
        <NoData message="찜한 책이 없습니다." />
      </div>
    </>
  )
}
