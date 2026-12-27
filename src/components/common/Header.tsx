import { motion } from 'motion/react'
import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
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

      <nav className="flex gap-4 whitespace-nowrap sm:gap-14 lg:absolute lg:left-[40%]">
        {NAV_ITEMS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            className="relative text-body2 sm:text-body1"
          >
            {({ isActive }) => (
              <>
                {label}
                {/* layoutId가 같아서 메뉴를 바꾸면 밑줄이 옆으로 미끄러진다. */}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-2.5 h-px bg-primary"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
