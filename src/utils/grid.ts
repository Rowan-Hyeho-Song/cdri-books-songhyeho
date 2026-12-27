// 카드 보기에서 빈칸 없이 꽉 찬 줄까지만 센 개수
// 펼친 책은 혼자 한 줄 다 차지하니까 빼고 계산
export function getFullRowCount(count: number, columns: number, openCount = 0) {
  const closedCount = count - openCount
  return openCount + Math.floor(closedCount / columns) * columns
}
