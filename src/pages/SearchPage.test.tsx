import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Book } from '@/api/books'
import SearchPage from '@/pages/SearchPage'
import { createBook } from '@/test/createBook'

const fetchMock = vi.fn()

function mockBooks(books: Book[]) {
  const meta = {
    total_count: books.length,
    pageable_count: books.length,
    is_end: true,
  }
  fetchMock.mockImplementation(async () =>
    Response.json({ meta, documents: books }),
  )
}

function getRequestedParams() {
  const url: string = fetchMock.mock.lastCall?.[0]
  return Object.fromEntries(new URLSearchParams(url.split('?')[1]))
}

function renderPage(path = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <SearchPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('도서 검색', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('검색어를 입력하고 Enter를 누르면 결과가 나온다', async () => {
    mockBooks([createBook({ title: '리액트를 다루는 기술' })])
    renderPage()

    await userEvent.type(screen.getByLabelText('도서 검색어'), '리액트{Enter}')

    expect(await screen.findByText('리액트를 다루는 기술')).toBeTruthy()
    expect(getRequestedParams()).toEqual({
      query: '리액트',
      page: '1',
      size: '10',
    })
  })

  it('상세 검색을 하면 조건으로 검색하고 뱃지를 보여준다', async () => {
    mockBooks([createBook()])
    renderPage()

    await userEvent.click(screen.getByRole('button', { name: '상세검색' }))
    await userEvent.type(screen.getByLabelText('상세 검색어'), '한강')
    await userEvent.click(screen.getByRole('button', { name: '검색하기' }))

    expect(await screen.findByText('제목: 한강')).toBeTruthy()
    expect(getRequestedParams()).toMatchObject({
      query: '한강',
      target: 'title',
    })
  })

  it('전체 검색을 하면 상세 검색 조건이 초기화된다', async () => {
    mockBooks([createBook()])
    renderPage('/?query=한강&target=person')
    expect(await screen.findByText('저자명: 한강')).toBeTruthy()

    await userEvent.type(screen.getByLabelText('도서 검색어'), '자바{Enter}')

    expect(await screen.findByText('"자바" 검색 결과')).toBeTruthy()
    expect(getRequestedParams()).not.toHaveProperty('target')
  })

  it('결과가 없으면 안내 문구가 나온다', async () => {
    mockBooks([])
    renderPage('/?query=없는책')

    expect(await screen.findByText('검색된 결과가 없습니다.')).toBeTruthy()
  })

  it('오류가 나면 다시 시도할 수 있다', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }))
    renderPage('/?query=리액트')
    const retryButton = await screen.findByRole('button', { name: '다시 시도' })

    mockBooks([createBook({ title: '다시 불러온 책' })])
    await userEvent.click(retryButton)

    expect(await screen.findByText('다시 불러온 책')).toBeTruthy()
  })
})
