'use client'

import { useEffect, useState } from 'react'

export function PageLoader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let frame = 0
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 14 + 4)
        return next
      })
      frame++
      if (frame > 30) clearInterval(interval)
    }, 90)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setDone(true), 500)
      return () => clearTimeout(t)
    }
  }, [progress])

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative mb-8 h-20 w-20">
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: 'oklch(0.72 0.17 245)',
            borderRightColor: 'oklch(0.62 0.21 300)',
            animation: 'loader-spin 1s linear infinite',
          }}
        />
        <div
          className="absolute inset-2 rounded-full border-2 border-transparent"
          style={{
            borderBottomColor: 'oklch(0.62 0.21 300)',
            animation: 'loader-spin 1.4s linear infinite reverse',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold text-gradient">
          MG
        </div>
      </div>
      <div className="h-px w-48 overflow-hidden rounded-full bg-border">
        <div
          className="h-full bg-gradient-to-r from-electric to-violet transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
        {Math.round(progress)}%
      </p>
    </div>
  )
}
