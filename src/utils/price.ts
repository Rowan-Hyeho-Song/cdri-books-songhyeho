import type { Book } from '@/api/books'

export function formatPrice(price: number) {
  return `${price.toLocaleString()}원`
}

// 할인가 없으면 -1로 옴
function hasSalePrice(book: Book) {
  return book.sale_price > 0
}

// 원가랑 할인가가 같은 책도 있음
export function isDiscounted(book: Book) {
  return hasSalePrice(book) && book.sale_price < book.price
}

export function getDisplayPrice(book: Book) {
  const price = hasSalePrice(book) ? book.sale_price : book.price
  return price > 0 ? formatPrice(price) : '가격 정보 없음'
}
