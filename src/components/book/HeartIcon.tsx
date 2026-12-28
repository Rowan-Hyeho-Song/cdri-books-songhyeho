import * as motion from 'motion/react-m'

import fillIcon from '@/assets/icons/heart-fill.svg'

interface HeartIconProps {
  outlineIcon: string
  isFilled: boolean
}

export default function HeartIcon({ outlineIcon, isFilled }: HeartIconProps) {
  return (
    <span className="relative block size-full">
      <img src={outlineIcon} alt="" className="size-full" />
      <motion.img
        src={fillIcon}
        alt=""
        initial={false}
        animate={{ scale: isFilled ? 1 : 0 }}
        transition={
          isFilled
            ? { type: 'spring', stiffness: 500, damping: 15 }
            : { duration: 0.15 }
        }
        // 애니메이션 기능을 못 받으면 크기가 안 바뀌어서 직접 켜고 끔
        className={`absolute inset-0 size-full ${isFilled ? 'in-[.no-motion]:transform-none!' : 'in-[.no-motion]:hidden'}`}
      />
    </span>
  )
}
