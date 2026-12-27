interface CountTextProps {
  label: string
  count: number
}

export default function CountText({ label, count }: CountTextProps) {
  return (
    <p className="flex min-w-0 gap-4 text-caption">
      <span className="truncate" title={label}>
        {label}
      </span>
      <span className="shrink-0">
        총 <span className="text-primary">{count.toLocaleString()}</span>건
      </span>
    </p>
  )
}
