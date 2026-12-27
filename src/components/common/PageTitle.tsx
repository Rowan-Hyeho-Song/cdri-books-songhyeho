import type { ReactNode } from 'react'

interface PageTitleProps {
  children: ReactNode
}

export default function PageTitle({ children }: PageTitleProps) {
  return <h1 className="text-title2 text-ink-title">{children}</h1>
}
