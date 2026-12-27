import { motion } from 'motion/react'

import bookIcon from '@/assets/icon-book.png'

interface NoDataProps {
  message: string
}

export default function NoData({ message }: NoDataProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-5"
    >
      <img src={bookIcon} alt="" width={80} height={80} />
      <p className="text-center text-caption text-ink-secondary">{message}</p>
    </motion.div>
  )
}
