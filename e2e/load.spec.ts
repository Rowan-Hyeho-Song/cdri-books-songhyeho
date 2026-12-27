import { expect, test, type Page } from '@playwright/test'

import { createBooks, mockBooks } from './mockBooks'

const COVER_URL = 'https://covers.test'

// 카카오처럼 썸네일 주소의 fname에 원본 주소를 넣음
const books = createBooks(600).map((book, index) => ({
  ...book,
  thumbnail: `${COVER_URL}/thumbnail/${index}?fname=${COVER_URL}/original/${index}`,
}))

// Picsum에서 받아둔 사진 10장을 책마다 다른 주소로 응답 (주소가 같으면 캐시돼서 부하가 없음)
async function mockCovers(page: Page) {
  await page.route(`${COVER_URL}/**`, (route) => {
    const [, size, index] = new URL(route.request().url()).pathname.split('/')
    return route.fulfill({
      path: `e2e/covers/${size}-${Number(index) % 10}.jpg`,
    })
  })
}

// 맨 위까지 스크롤하면서 화면이 한 번 그려지는 평균 시간 측정
function measureFrameTime(page: Page) {
  return page.evaluate(async () => {
    const start = performance.now()
    let frameCount = 0

    while (window.scrollY > 0) {
      window.scrollBy(0, -300)
      await new Promise(requestAnimationFrame)
      frameCount++
    }
    return (performance.now() - start) / frameCount
  })
}

const VIEWS = [
  { name: '리스트', viewMode: 'list', coverWidth: 120 },
  { name: '카드', viewMode: 'card', coverWidth: 458 },
]

for (const { name, viewMode, coverWidth } of VIEWS) {
  test(`${name} 보기로 표지 있는 책을 500권까지 스크롤해도 느려지지 않는다`, async ({
    page,
  }) => {
    test.setTimeout(90_000)
    await mockBooks(page, books)
    await mockCovers(page)
    await page.addInitScript((mode) => {
      const saved = { state: { viewMode: mode }, version: 0 }
      localStorage.setItem('view-option', JSON.stringify(saved))
    }, viewMode)
    await page.goto('/?query=리액트')

    // 끝까지 반복해서 스크롤
    await expect(async () => {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      expect(await page.getByRole('article').count()).toBe(500)
    }).toPass({ intervals: [50], timeout: 60_000 })

    // 저사양 기기처럼 CPU를 6배 느리게
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 })

    const frameTime = await measureFrameTime(page)
    console.log(`${name} 500권: 화면당 평균 ${frameTime.toFixed(1)}ms`)

    // 60fps면 16.7ms, 30fps(33ms)까지 허용
    expect(frameTime).toBeLessThan(33)

    const coverWidths = await page
      .getByRole('img', { name: '표지' })
      .evaluateAll((images: HTMLImageElement[]) =>
        images.map((image) => image.naturalWidth),
      )
    expect(coverWidths).toEqual(Array(500).fill(coverWidth))
  })
}
