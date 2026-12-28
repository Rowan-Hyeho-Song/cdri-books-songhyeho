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
        className="absolute inset-0 size-full"
      />
    </span>
  )
}
