const BOOK_SEARCH_URL = 'https://dapi.kakao.com/v3/search/book'

export const PAGE_SIZE = 10

export interface Book {
  title: string
  contents: string
  url: string
  isbn: string
  datetime: string
  authors: string[]
  publisher: string
  translators: string[]
  price: number
  sale_price: number
  thumbnail: string
  status: string
}

export interface BookSearchResponse {
  meta: {
    total_count: number
    pageable_count: number
    is_end: boolean
  }
  documents: Book[]
}

interface SearchBooksParams {
  query: string
  page: number
  size: number
  signal?: AbortSignal
}

export async function searchBooks({
  query,
  page,
  size,
  signal,
}: SearchBooksParams): Promise<BookSearchResponse> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    size: String(size),
  })

  const response = await fetch(`${BOOK_SEARCH_URL}?${params}`, {
    headers: {
      Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}`,
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`책 검색에 실패했습니다. (상태 코드: ${response.status})`)
  }

  return response.json()
}
