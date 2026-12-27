// 책 소개에 <, >가 &lt; &gt;로 바뀌어서 오는 경우가 있음
export function decodeText(text: string) {
  return text
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
}
