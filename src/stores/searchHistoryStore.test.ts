import { beforeEach, describe, expect, it } from 'vitest'

import { useSearchHistoryStore } from '@/stores/searchHistoryStore'

describe('검색 기록', () => {
  beforeEach(() => useSearchHistoryStore.setState({ keywords: [] }))

  it('최근 검색어부터 8개까지만 남는다', () => {
    const { addKeyword } = useSearchHistoryStore.getState()
    const words = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

    words.forEach(addKeyword)

    expect(useSearchHistoryStore.getState().keywords).toEqual([
      '9',
      '8',
      '7',
      '6',
      '5',
      '4',
      '3',
      '2',
    ])
  })

  it('이미 있는 검색어는 맨 위로 올라간다', () => {
    const { addKeyword } = useSearchHistoryStore.getState()

    addKeyword('리액트')
    addKeyword('자바')
    addKeyword('리액트')

    expect(useSearchHistoryStore.getState().keywords).toEqual([
      '리액트',
      '자바',
    ])
  })
})
