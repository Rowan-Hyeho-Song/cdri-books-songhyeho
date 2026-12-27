import { useState, type SubmitEvent } from 'react'

import { SEARCH_TARGETS, type SearchTarget } from '@/api/books'
import closeIcon from '@/assets/icons/close-small.svg'
import { Button } from '@/components/common/Button'
import Select from '@/components/common/Select'

interface DetailSearchFormProps {
  initialTarget?: SearchTarget
  initialKeyword: string
  onSearch: (keyword: string, target: SearchTarget) => void
  onClose: () => void
}

export default function DetailSearchForm({
  initialTarget = 'title',
  initialKeyword,
  onSearch,
  onClose,
}: DetailSearchFormProps) {
  const [target, setTarget] = useState(initialTarget)
  const [keyword, setKeyword] = useState(initialKeyword)

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()
    if (trimmedKeyword) onSearch(trimmedKeyword, target)
  }

  return (
    <form onSubmit={handleSubmit} className="px-6 py-9">
      <button
        type="button"
        aria-label="상세검색 닫기"
        onClick={onClose}
        className="absolute top-2 right-2 flex size-5 items-center justify-center before:absolute before:-inset-2"
      >
        <img src={closeIcon} alt="" />
      </button>

      <div className="flex gap-1">
        <Select
          label="검색 조건"
          options={SEARCH_TARGETS}
          value={target}
          onChange={setTarget}
        />
        <input
          autoFocus
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="검색어 입력"
          aria-label="상세 검색어"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="h-9 min-w-0 flex-1 border-b border-primary px-2.5 text-body2 text-black outline-none placeholder:text-ink-subtitle"
        />
      </div>

      <Button type="submit" size="small" className="mt-4 w-full">
        검색하기
      </Button>
    </form>
  )
}
