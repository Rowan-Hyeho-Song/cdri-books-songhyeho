import type { Book } from '@/api/books'

// 테스트마다 필요한 값만 바꿔서 사용
export function createBook(book: Partial<Book> = {}): Book {
  return {
    title: '테스트 책',
    contents: '책 소개',
    url: 'https://example.com/book/1',
    isbn: '1234567890 1234567890123',
    datetime: '2026-01-01T00:00:00.000+09:00',
    authors: ['저자'],
    publisher: '출판사',
    translators: [],
    price: 10000,
    sale_price: 9000,
    thumbnail: '',
    status: '정상판매',
    ...book,
  }
}
