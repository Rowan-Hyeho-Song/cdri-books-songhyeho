import * as motion from 'motion/react-m'
import { useId } from 'react'
import { NavLink } from 'react-router'

interface NavTabsProps {
  tabs: { path: string; label: string }[]
}

export default function NavTabs({ tabs }: NavTabsProps) {
  // 한 화면에 탭이 여러 개여도 밑줄 안 섞이게
  const underlineId = useId()

  return (
    <nav className="flex gap-4 whitespace-nowrap sm:gap-14">
      {tabs.map(({ path, label }) => (
        <NavLink
          key={label}
          to={path}
          className="relative text-body2 sm:text-body1"
        >
          {({ isActive }) => (
            <>
              {label}
              {isActive && (
                <motion.span
                  layoutId={underlineId}
                  className="absolute inset-x-0 -bottom-2.5 h-px bg-primary"
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
