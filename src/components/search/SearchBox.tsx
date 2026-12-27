import { useState, type SubmitEvent } from 'react'

import searchIcon from '@/assets/icons/search.svg'

interface SearchBoxProps {
  initialKeyword: string
  onSearch: (keyword: string) => void
}

export default function SearchBox({
  initialKeyword,
  onSearch,
}: SearchBoxProps) {
  const [keyword, setKeyword] = useState(initialKeyword)

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()
    if (trimmedKeyword) onSearch(trimmedKeyword)
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex h-[50px] max-w-[480px] items-center gap-[11px] rounded-full bg-light-gray px-2.5 outline-primary focus-within:outline-2"
    >
      <img src={searchIcon} alt="" />
      <input
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="검색어를 입력하세요"
        aria-label="도서 검색어"
        enterKeyHint="search"
        className="min-w-0 flex-1 text-caption text-black outline-none placeholder:text-ink-subtitle"
      />
    </form>
  )
}
