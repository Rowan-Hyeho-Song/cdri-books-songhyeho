import { expect, test } from '@playwright/test'

import { createBook } from '../src/test/createBook'
import { createBooks, mockBooks } from './mockBooks'

test('찜한 책은 새로고침해도 남고, 해제하면 목록에서 빠진다', async ({
  page,
}) => {
  await mockBooks(page, createBooks(3))
  await page.goto('/?query=리액트')
  await page.getByRole('button', { name: '책 2 찜하기' }).click()

  await page.getByRole('link', { name: '내가 찜한 책' }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: '책 2' })).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(1)

  await page.getByRole('button', { name: '책 2 찜하기' }).click()
  await expect(page.getByText('찜한 책이 없습니다.')).toBeVisible()
})

test('ISBN이 같은 월간지도 누른 책만 찜하고 펼친다', async ({ page }) => {
  await mockBooks(page, [
    createBook({ title: '1월호', url: 'https://example.com/1' }),
    createBook({ title: '3월호', url: 'https://example.com/3' }),
  ])
  await page.goto('/?query=월간지')

  await page.getByRole('button', { name: '3월호 찜하기' }).click()
  await page.getByRole('button', { name: '3월호 상세보기' }).click()

  await expect(
    page.getByRole('button', { name: '3월호 찜하기' }),
  ).toHaveAttribute('aria-pressed', 'true')
  await expect(
    page.getByRole('button', { name: '1월호 찜하기' }),
  ).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByText('책 소개', { exact: true })).toHaveCount(2)
})

test('탭 두 개에서 찜해도 서로 지워지지 않는다', async ({ page, context }) => {
  const otherPage = await context.newPage()
  for (const tab of [page, otherPage]) {
    await mockBooks(tab, createBooks(3))
    await tab.goto('/?query=리액트')
  }

  await page.getByRole('button', { name: '책 1 찜하기' }).click()
  await expect(
    otherPage.getByRole('button', { name: '책 1 찜하기' }),
  ).toHaveAttribute('aria-pressed', 'true')

  await otherPage.getByRole('button', { name: '책 2 찜하기' }).click()
  await page.getByRole('link', { name: '내가 찜한 책' }).click()
  await expect(page.getByRole('article')).toHaveCount(2)
})
