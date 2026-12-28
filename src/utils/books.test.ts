import { describe, expect, it } from 'vitest'

import { createBook } from '@/test/createBook'
import { removeDuplicateBooks } from '@/utils/books'

describe('removeDuplicateBooks', () => {
  it('같은 책은 먼저 나온 것만 남긴다', () => {
    const first = createBook({ url: 'https://example.com/1' })
    const second = createBook({ url: 'https://example.com/2' })

    expect(removeDuplicateBooks([first, second, { ...first }])).toEqual([
      first,
      second,
    ])
  })

  it('ISBN이 같아도 주소가 다르면 다른 책으로 본다', () => {
    const january = createBook({ url: 'https://example.com/1' })
    const march = createBook({ url: 'https://example.com/3' })

    expect(removeDuplicateBooks([january, march])).toHaveLength(2)
  })
})
