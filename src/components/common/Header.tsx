import { useState } from 'react'
import { Link, useLocation } from 'react-router'

import NavTabs from '@/components/common/NavTabs'

export default function Header() {
  const { pathname, search } = useLocation()
  const [lastSearch, setLastSearch] = useState('')

  // 찜 목록 갔다 와도 검색 결과 남게 마지막 검색 주소 기억
  if (pathname === '/' && search !== lastSearch) setLastSearch(search)

  const tabs = [
    { path: `/${lastSearch}`, label: '도서 검색' },
    { path: '/favorites', label: '내가 찜한 책' },
  ]

  return (
    <header className="relative flex h-20 items-center justify-between px-5 pb-1.5 lg:px-[8.33%]">
      <Link
        to="/"
        className="text-caption font-bold whitespace-nowrap sm:text-title1"
      >
        CERTICOS BOOKS
      </Link>

      <div className="lg:absolute lg:left-[40%]">
        <NavTabs tabs={tabs} />
      </div>
    </header>
  )
}
