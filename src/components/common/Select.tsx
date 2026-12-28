import { AnimatePresence } from 'motion/react'
import * as motion from 'motion/react-m'
import { useCallback, useRef, useState } from 'react'

import arrowIcon from '@/assets/icons/select-arrow.svg'
import { useDismiss } from '@/hooks/useDismiss'

interface SelectProps<T> {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

export default function Select<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: SelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])
  const containerRef = useDismiss<HTMLDivElement>(isOpen, close)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const selectedOption = options.find((option) => option.value === value)
  const otherOptions = options.filter((option) => option.value !== value)

  const handleSelect = (newValue: T) => {
    onChange(newValue)
    close()
    triggerRef.current?.focus()
  }

  return (
    <div ref={containerRef} className="relative w-[100px]">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${selectedOption?.label}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-1 pl-2 text-body2 font-bold"
      >
        {selectedOption?.label}
        <img
          src={arrowIcon}
          alt=""
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-full z-20 mt-1.5 bg-white shadow-[0_0_4px_rgb(0_0_0/0.25)]"
          >
            {otherOptions.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className="h-[30px] w-full px-2 text-left text-body2 text-ink-subtitle hover:bg-light-gray hover:text-ink"
                >
                  {option.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
