import type { ComponentProps } from 'react'

const BASE_STYLE =
  'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg whitespace-nowrap transition motion-safe:active:scale-97 disabled:opacity-50'

const VARIANT_STYLE = {
  primary: 'bg-primary text-white hover:brightness-95',
  secondary: 'bg-light-gray text-ink-secondary hover:brightness-97',
  outline:
    'border border-ink-subtitle bg-white text-ink-subtitle hover:bg-light-gray',
}

const SIZE_STYLE = {
  large: 'h-12 px-5 text-caption',
  small: 'h-9 px-2.5 text-body2',
}

interface ButtonStyleProps {
  variant?: keyof typeof VARIANT_STYLE
  size?: keyof typeof SIZE_STYLE
}

type ButtonProps = ComponentProps<'button'> & ButtonStyleProps
type ButtonLinkProps = ComponentProps<'a'> & ButtonStyleProps

export function Button({
  variant = 'primary',
  size = 'large',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${BASE_STYLE} ${VARIANT_STYLE[variant]} ${SIZE_STYLE[size]} ${className}`}
      {...props}
    />
  )
}

/** 버튼 모양의 외부 링크. 항상 새 탭으로 연다. */
export function ButtonLink({
  variant = 'primary',
  size = 'large',
  className = '',
  ...props
}: ButtonLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${BASE_STYLE} ${VARIANT_STYLE[variant]} ${SIZE_STYLE[size]} ${className}`}
      {...props}
    />
  )
}
