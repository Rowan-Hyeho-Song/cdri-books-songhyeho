import { describe, expect, it } from 'vitest'

import { createBook } from '@/test/createBook'
import { getDisplayPrice, isDiscounted } from '@/utils/price'

describe('getDisplayPrice', () => {
  it('할인가가 있으면 할인가를 보여준다', () => {
    const book = createBook({ price: 15000, sale_price: 13500 })
    expect(getDisplayPrice(book)).toBe('13,500원')
  })

  it('할인가가 없으면(-1) 원가를 보여준다', () => {
    const book = createBook({ price: 15000, sale_price: -1 })
    expect(getDisplayPrice(book)).toBe('15,000원')
  })

  it('원가도 없으면 안내 문구를 보여준다', () => {
    const book = createBook({ price: 0, sale_price: -1 })
    expect(getDisplayPrice(book)).toBe('가격 정보 없음')
  })
})

describe('isDiscounted', () => {
  it('할인가가 원가보다 쌀 때만 할인으로 본다', () => {
    const getResult = (sale_price: number) =>
      isDiscounted(createBook({ price: 15000, sale_price }))

    expect(getResult(13500)).toBe(true)
    expect(getResult(15000)).toBe(false)
    expect(getResult(-1)).toBe(false)
  })
})
