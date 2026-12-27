import { Link } from 'react-router'

import NavTabs from '@/components/common/NavTabs'

const TABS = [
  { path: '/', label: '도서 검색' },
  { path: '/favorites', label: '내가 찜한 책' },
]

export default function Header() {
  return (
    <header className="relative flex h-20 items-center justify-between px-5 pb-1.5 lg:px-[8.33%]">
      <Link
        to="/"
        className="text-caption font-bold whitespace-nowrap sm:text-title1"
      >
        CERTICOS BOOKS
      </Link>

      <div className="lg:absolute lg:left-[40%]">
        <NavTabs tabs={TABS} />
      </div>
    </header>
  )
}
