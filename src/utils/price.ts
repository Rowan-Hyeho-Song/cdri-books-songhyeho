import type { Book } from '@/api/books'

export function formatPrice(price: number) {
  return `${price.toLocaleString()}원`
}

// 할인가 없으면 -1로 옴
export function hasSalePrice(book: Book) {
  return book.sale_price > 0
}

export function getDisplayPrice(book: Book) {
  const price = hasSalePrice(book) ? book.sale_price : book.price
  return price > 0 ? formatPrice(price) : '가격 정보 없음'
}
