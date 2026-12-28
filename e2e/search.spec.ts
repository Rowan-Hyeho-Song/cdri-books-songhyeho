import { expect, test } from '@playwright/test'

import { createBook } from '../src/test/createBook'
import { createBooks, mockBooks } from './mockBooks'

test.beforeEach(({ page }) => mockBooks(page, createBooks(25)))

test('검색하면 10권이 나오고 스크롤하면 이어서 나온다', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('도서 검색어').fill('리액트')
  await page.getByLabel('도서 검색어').press('Enter')

  const books = page.getByRole('article')
  await expect(books).toHaveCount(10)
  await expect(page.getByText('"리액트" 검색 결과')).toBeVisible()

  await books.last().scrollIntoViewIfNeeded()
  await expect(books).toHaveCount(20)

  await books.last().scrollIntoViewIfNeeded()
  await expect(books).toHaveCount(25)
})

test('같은 책이 다시 오면 한 번만 보여준다', async ({ page }) => {
  const books = createBooks(25)
  // 같은 페이지 안(4, 5번째), 다음 페이지(12번째)에 같은 책이 또 오는 경우
  books[4] = books[3]
  books[11] = books[3]
  await mockBooks(page, books)
  await page.goto('/?query=리액트')
  await expect(page.getByRole('article')).toHaveCount(9)

  await page.getByRole('article').last().scrollIntoViewIfNeeded()
  await expect(page.getByRole('heading', { name: '책 20' })).toBeVisible()
  await expect(page.getByRole('heading', { name: '책 4' })).toHaveCount(1)
})

test('상세 검색 조건은 새로고침해도 남아 있다', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '상세검색' }).click()
  await page.getByRole('button', { name: '검색 조건' }).click()
  await page.getByText('저자명', { exact: true }).click()
  await page.getByLabel('상세 검색어').fill('한강')
  await page.getByRole('button', { name: '검색하기' }).click()

  await expect(page.getByText('저자명: 한강')).toBeVisible()
  await expect(page).toHaveURL(/target=person/)

  await page.reload()
  await expect(page.getByText('저자명: 한강')).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(10)
})

test('상세검색을 Esc로 닫으면 포커스가 버튼으로 돌아온다', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: '상세검색', exact: true })
  await button.click()
  await expect(page.getByLabel('상세 검색어')).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(button).toBeFocused()
})

test('구매하기를 누르면 새 탭에서 책 페이지가 열린다', async ({
  page,
  context,
}) => {
  await context.route('https://example.com/**', (route) =>
    route.fulfill({ body: '책 페이지' }),
  )
  await page.goto('/?query=리액트')

  const newTab = page.waitForEvent('popup')
  await page.getByRole('link', { name: '구매하기' }).first().click()

  await expect(await newTab).toHaveURL('https://example.com/book/1')
})

test('최근 검색 기록을 전체 삭제할 수 있다', async ({ page }) => {
  await page.goto('/')
  const input = page.getByLabel('도서 검색어')
  await input.fill('리액트')
  await input.press('Enter')
  await expect(page.getByRole('article')).toHaveCount(10)

  await input.click()
  await expect(
    page.getByRole('button', { name: '리액트', exact: true }),
  ).toBeVisible()

  await page.getByRole('button', { name: '전체 삭제' }).click()
  await expect(page.getByText('최근 검색 기록')).toBeHidden()

  await page.reload()
  await input.click()
  await expect(page.getByText('최근 검색 기록')).toBeHidden()
})

test('모바일 너비에서 가로로 넘치지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/?query=리액트')
  await expect(page.getByRole('article').first()).toBeVisible()

  const pageWidth = await page.evaluate(
    () => document.documentElement.scrollWidth,
  )
  expect(pageWidth).toBeLessThanOrEqual(320)
})

test('인터넷이 끊기면 결과 없음이 아니라 오류로 안내한다', async ({
  page,
  context,
}) => {
  await page.goto('/')
  // 가짜 응답은 오프라인에서도 오기 때문에 끔
  await page.unrouteAll()
  await context.setOffline(true)
  await page.getByLabel('도서 검색어').fill('리액트')
  await page.getByLabel('도서 검색어').press('Enter')
  await expect(page.getByText('도서를 불러오지 못했습니다.')).toBeVisible()

  await context.setOffline(false)
  await mockBooks(page, createBooks(25))
  await page.getByRole('button', { name: '다시 시도' }).click()
  await expect(page.getByRole('article')).toHaveCount(10)
})

test('표지를 불러올 수 없으면 기본 이미지를 보여준다', async ({ page }) => {
  await page.route('https://covers.test/**', (route) =>
    route.fulfill({ status: 404 }),
  )
  await mockBooks(page, [
    createBook({ url: 'https://example.com/1', thumbnail: '' }),
    createBook({
      url: 'https://example.com/2',
      thumbnail: 'https://covers.test/1',
    }),
    createBook({ url: 'https://example.com/3', thumbnail: '//' }),
  ])
  await page.goto('/?query=리액트')
  await expect(page.getByAltText('표지 없음')).toHaveCount(3)

  await page.getByRole('button', { name: '카드로 보기' }).click()
  await expect(page.getByAltText('표지 없음')).toHaveCount(3)
})

test('애니메이션 파일을 못 받아도 책과 찜 표시가 보인다', async ({ page }) => {
  await page.route('**/motionFeatures*', (route) => route.abort())
  await page.goto('/?query=리액트')
  await expect(page.getByRole('article')).toHaveCount(10)

  // 투명해도 toBeVisible은 통과해서 투명한 요소가 남았는지 직접 확인
  const countTransparent = () =>
    page
      .locator('main [style*="opacity"]')
      .evaluateAll(
        (elements) =>
          elements.filter(
            (element) => getComputedStyle(element).opacity !== '1',
          ).length,
      )
  await expect.poll(countTransparent).toBe(0)

  await page.getByRole('button', { name: '책 1 상세보기' }).click()
  await expect(page.getByRole('heading', { name: '책 소개' })).toBeVisible()
  expect(await countTransparent()).toBe(0)

  const heartButton = page.getByRole('button', { name: '책 1 찜하기' })
  const filledHeart = heartButton.locator('img').last()
  await expect(filledHeart).toBeHidden()
  await heartButton.click()
  await expect(filledHeart).toBeVisible()
  await heartButton.click()
  await expect(filledHeart).toBeHidden()
})
