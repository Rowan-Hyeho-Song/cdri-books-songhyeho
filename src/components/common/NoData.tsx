import bookIcon from '@/assets/icon-book.webp?inline'

interface NoDataProps {
  message: string
}

export default function NoData({ message }: NoDataProps) {
  return (
    // 첫 화면에 바로 보이게 애니메이션 기능을 기다리지 않고 CSS로 처리
    <div className="flex flex-col items-center gap-5 transition duration-300 ease-out starting:opacity-0 motion-safe:starting:translate-y-2">
      <img src={bookIcon} alt="" width={80} height={80} />
      <p className="text-center text-caption text-ink-secondary">{message}</p>
    </div>
  )
}
