import type { Page } from '@playwright/test'

import type { Book } from '../src/api/books'
import { createBook } from '../src/test/createBook'

export function createBooks(count: number) {
  return Array.from({ length: count }, (_, index) =>
    createBook({
      title: `책 ${index + 1}`,
      url: `https://example.com/book/${index + 1}`,
      isbn: `isbn-${index + 1}`,
    }),
  )
}

// 키 없이도 항상 같은 결과가 나오게 카카오 API 대신 응답
export async function mockBooks(page: Page, books: Book[]) {
  await page.route(
    (url) => url.pathname === '/api/books',
    async (route) => {
      const params = new URL(route.request().url()).searchParams
      const size = Number(params.get('size'))
      const end = Number(params.get('page')) * size

      await route.fulfill({
        json: {
          meta: {
            total_count: books.length,
            pageable_count: books.length,
            is_end: end >= books.length,
          },
          documents: books.slice(end - size, end),
        },
      })
    },
  )
}
