import { Button } from '@/components/common/Button'

interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4">
      <p className="text-center text-caption text-ink-secondary">{message}</p>
      <Button variant="outline" size="small" onClick={onRetry}>
        다시 시도
      </Button>
    </div>
  )
}
