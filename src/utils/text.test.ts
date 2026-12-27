import { expect, it } from 'vitest'

import { decodeText } from '@/utils/text'

it('바뀌어서 온 기호를 원래 기호로 보여준다', () => {
  expect(decodeText('&lt;소년이 온다&gt; Q&amp;A')).toBe('<소년이 온다> Q&A')
})
