import { beforeEach, describe, expect, it } from 'vitest'

import { useFavoriteStore } from '@/stores/favoriteStore'
import { createBook } from '@/test/createBook'

describe('찜하기', () => {
  beforeEach(() => useFavoriteStore.setState({ favorites: [] }))

  it('찜한 책을 다시 누르면 찜 목록에서 빠진다', () => {
    const book = createBook()
    const { toggleFavorite } = useFavoriteStore.getState()

    toggleFavorite(book)
    expect(useFavoriteStore.getState().favorites).toEqual([book])

    toggleFavorite(book)
    expect(useFavoriteStore.getState().favorites).toEqual([])
  })

  it('isbn이 같은 월간지도 서로 다른 책으로 구분한다', () => {
    const january = createBook({ title: '1월호', url: 'https://example.com/1' })
    const march = createBook({ title: '3월호', url: 'https://example.com/3' })
    const { toggleFavorite } = useFavoriteStore.getState()

    toggleFavorite(january)
    toggleFavorite(march)

    expect(useFavoriteStore.getState().favorites).toEqual([march, january])
  })
})
