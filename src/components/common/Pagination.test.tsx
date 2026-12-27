import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Pagination from '@/components/common/Pagination'

function getPageNumbers() {
  return screen
    .getAllByRole('button', { name: /^\d+페이지$/ })
    .map((button) => button.textContent)
}

describe('Pagination', () => {
  it('현재 페이지를 가운데 두고 5개씩 보여준다', () => {
    render(<Pagination page={6} totalPages={13} onChange={() => {}} />)
    expect(getPageNumbers()).toEqual(['4', '5', '6', '7', '8'])
  })

  it('마지막 페이지에서는 끝에서 5개를 보여주고 다음 버튼을 막는다', () => {
    render(<Pagination page={13} totalPages={13} onChange={() => {}} />)

    expect(getPageNumbers()).toEqual(['9', '10', '11', '12', '13'])
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: '다음 페이지' })
        .disabled,
    ).toBe(true)
  })

  it('맨 뒤 버튼을 누르면 마지막 페이지로 간다', async () => {
    const handleChange = vi.fn()
    render(<Pagination page={1} totalPages={13} onChange={handleChange} />)

    await userEvent.click(screen.getByRole('button', { name: '맨 뒤 페이지' }))
    expect(handleChange).toHaveBeenCalledWith(13)
  })

  it('한 페이지뿐이면 보이지 않는다', () => {
    render(<Pagination page={1} totalPages={1} onChange={() => {}} />)
    expect(screen.queryByRole('navigation')).toBeNull()
  })
})
