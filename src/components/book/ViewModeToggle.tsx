import * as motion from 'motion/react-m'

import cardIcon from '@/assets/icons/view-card.svg'
import listIcon from '@/assets/icons/view-list.svg'
import { useViewOptionStore, type ViewMode } from '@/stores/viewOptionStore'

const VIEW_MODES: { mode: ViewMode; label: string; icon: string }[] = [
  { mode: 'list', label: '리스트로 보기', icon: listIcon },
  { mode: 'card', label: '카드로 보기', icon: cardIcon },
]

export default function ViewModeToggle() {
  const viewMode = useViewOptionStore((state) => state.viewMode)
  const setViewMode = useViewOptionStore((state) => state.setViewMode)

  return (
    <div className="flex rounded-lg bg-light-gray p-0.5">
      {VIEW_MODES.map(({ mode, label, icon }) => {
        const isSelected = mode === viewMode

        return (
          <button
            key={mode}
            type="button"
            aria-label={label}
            aria-pressed={isSelected}
            title={label}
            onClick={() => setViewMode(mode)}
            className="relative flex size-8 items-center justify-center"
          >
            {isSelected && (
              <motion.span
                layoutId="view-mode"
                className="absolute inset-0 rounded-md bg-white shadow-sm"
              />
            )}
            <img
              src={icon}
              alt=""
              className={`relative transition-opacity ${isSelected ? '' : 'opacity-40'}`}
            />
          </button>
        )
      })}
    </div>
  )
}
