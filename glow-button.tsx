'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlowButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

export function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
  ariaLabel,
}: GlowButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]'

  const styles =
    variant === 'primary'
      ? 'text-primary-foreground shadow-[0_8px_30px_-6px_oklch(0.6_0.2_270_/_0.6)] hover:shadow-[0_14px_44px_-8px_oklch(0.62_0.22_275_/_0.75)] hover:-translate-y-0.5'
      : 'glass text-foreground hover:-translate-y-0.5 hover:border-electric/40'

  const inner = (
    <>
      {variant === 'primary' && (
        <span className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,oklch(0.7_0.17_245),oklch(0.62_0.21_300)_55%,oklch(0.7_0.17_245))] bg-[length:200%_auto] animate-shimmer" />
      )}
      {/* sheen */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={cn(base, styles, className)}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(base, styles, className)}
    >
      {inner}
    </button>
  )
}
