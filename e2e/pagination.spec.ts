import { expect, test } from '@playwright/test'

import { createBooks, mockBooks } from './mockBooks'

test.beforeEach(async ({ page }) => {
  await mockBooks(page, createBooks(25))
  await page.goto('/?query=리액트')
  await expect(
    page.getByRole('heading', { name: '책 1', exact: true }),
  ).toBeVisible()
})

test('보던 페이지는 새로고침, 뒤로 가기 후에도 유지된다', async ({ page }) => {
  await page.getByRole('button', { name: '2페이지' }).click()
  await expect(page.getByRole('heading', { name: '책 11' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { name: '책 11' })).toBeVisible()

  await page.goBack()
  await expect(
    page.getByRole('heading', { name: '책 1', exact: true }),
  ).toBeVisible()
})

test('맨 뒤 버튼을 누르면 마지막 페이지로 간다', async ({ page }) => {
  await page.getByRole('button', { name: '맨 뒤 페이지' }).click()

  await expect(page.getByRole('heading', { name: '책 21' })).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(5)
  await expect(page.getByRole('button', { name: '다음 페이지' })).toBeDisabled()
})

test('리스트로만 보여준다', async ({ page }) => {
  await expect(page.getByRole('button', { name: '카드로 보기' })).toHaveCount(0)
})
