// 썸네일은 120px라 크게 보면 흐림. fname에 원본 주소가 들어있음
export function getOriginalCoverUrl(thumbnail: string) {
  if (!URL.canParse(thumbnail)) return thumbnail

  const originalUrl = new URL(thumbnail).searchParams.get('fname')
  return originalUrl ? originalUrl.replace('http://', 'https://') : thumbnail
}
