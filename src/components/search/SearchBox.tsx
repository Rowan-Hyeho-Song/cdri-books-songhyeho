import { AnimatePresence } from 'motion/react'
import { useCallback, useRef, useState, type SubmitEvent } from 'react'

import closeIcon from '@/assets/icons/close.svg'
import searchIcon from '@/assets/icons/search.svg'
import SearchHistory from '@/components/search/SearchHistory'
import { useDismiss } from '@/hooks/useDismiss'
import { useSearchHistoryStore } from '@/stores/searchHistoryStore'

interface SearchBoxProps {
  initialKeyword: string
  detailLabel?: string
  isSearched: boolean
  onSearch: (keyword: string) => void
  onReset: () => void
}

export default function SearchBox({
  initialKeyword,
  detailLabel,
  isSearched,
  onSearch,
  onReset,
}: SearchBoxProps) {
  const [keyword, setKeyword] = useState(initialKeyword)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const { keywords, addKeyword, removeKeyword, clearKeywords } =
    useSearchHistoryStore()

  const inputRef = useRef<HTMLInputElement>(null)
  const closeHistory = useCallback(() => setIsHistoryOpen(false), [])
  const containerRef = useDismiss<HTMLDivElement>(isHistoryOpen, closeHistory)

  const search = (newKeyword: string) => {
    setKeyword(newKeyword)
    addKeyword(newKeyword)
    closeHistory()
    onSearch(newKeyword)
  }

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()
    if (trimmedKeyword) search(trimmedKeyword)
  }

  const handleRemove = (removedKeyword: string) => {
    removeKeyword(removedKeyword)
    inputRef.current?.focus()
  }

  const handleClear = () => {
    clearKeywords()
    inputRef.current?.focus()
  }

  return (
    // 기록이 펼쳐져도 아래 목록 안 밀리게 absolute로 띄움
    <div className="relative h-[50px] md:max-w-[480px] md:flex-1">
      <div
        ref={containerRef}
        className="absolute inset-x-0 top-0 z-20 rounded-[25px] bg-light-gray outline-primary has-[input:focus]:outline-2"
      >
        <form
          role="search"
          onSubmit={handleSubmit}
          className="flex h-[50px] items-center gap-[11px] px-2.5"
        >
          <img src={searchIcon} alt="" />
          {/* 새 검색어 입력하면 숨김, 상세 검색이랑 같이 검색되는 걸로 안 보이게 */}
          {detailLabel && !keyword && (
            <label
              htmlFor="book-search"
              title={detailLabel}
              className="min-w-0 truncate rounded-full bg-primary px-3 py-1 text-body2 text-white"
            >
              {detailLabel}
            </label>
          )}
          <input
            id="book-search"
            ref={inputRef}
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            onFocus={() => setIsHistoryOpen(true)}
            onClick={() => setIsHistoryOpen(true)}
            placeholder={detailLabel ? '' : '검색어를 입력하세요'}
            aria-label="도서 검색어"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="min-w-4 flex-1 text-caption text-black outline-none placeholder:text-ink-subtitle"
          />
          {/* 검색한 상태에서만 노출, 기록 삭제 버튼이랑 세로줄 맞춤 */}
          {isSearched && (
            <button
              type="button"
              aria-label="검색 초기화"
              onClick={onReset}
              className="mr-[15px] shrink-0"
            >
              <img src={closeIcon} alt="" />
            </button>
          )}
        </form>

        <AnimatePresence>
          {isHistoryOpen && keywords.length > 0 && (
            <SearchHistory
              keywords={keywords}
              onSelect={search}
              onRemove={handleRemove}
              onClear={handleClear}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
