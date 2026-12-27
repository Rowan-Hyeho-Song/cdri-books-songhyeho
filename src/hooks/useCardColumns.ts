import { useEffect, useState } from 'react'

// listStyle의 sm, lg 열 개수랑 맞춰야 함
const smallScreen = window.matchMedia('(width >= 40rem)')
const largeScreen = window.matchMedia('(width >= 64rem)')

function getColumns() {
  if (largeScreen.matches) return 4
  if (smallScreen.matches) return 3
  return 2
}

export function useCardColumns() {
  const [columns, setColumns] = useState(getColumns)

  useEffect(() => {
    const handleChange = () => setColumns(getColumns())

    smallScreen.addEventListener('change', handleChange)
    largeScreen.addEventListener('change', handleChange)

    return () => {
      smallScreen.removeEventListener('change', handleChange)
      largeScreen.removeEventListener('change', handleChange)
    }
  }, [])

  return columns
}
