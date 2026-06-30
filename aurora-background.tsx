'use client'

import { useEffect, useMemo, useState } from 'react'

type Particle = {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  hue: 'electric' | 'violet'
}

export function AuroraBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const particles = useMemo<Particle[]>(() => {
    const count = 26
    return Array.from({ length: count }).map((_, i) => ({
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 12 + Math.random() * 16,
      delay: Math.random() * 18,
      drift: (Math.random() - 0.5) * 160,
      hue: i % 2 === 0 ? 'electric' : 'violet',
    }))
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* base vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,oklch(0.22_0.06_270_/_0.7),transparent_55%)]" />

      {/* Aurora blobs */}
      <div className="aurora-a absolute -left-1/4 -top-1/3 h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,oklch(0.6_0.2_250_/_0.45),transparent_65%)] blur-3xl" />
      <div className="aurora-b absolute -right-1/4 top-1/4 h-[75vh] w-[75vh] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.22_300_/_0.4),transparent_65%)] blur-3xl" />
      <div className="aurora-a absolute bottom-[-20%] left-1/3 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,oklch(0.6_0.18_230_/_0.32),transparent_65%)] blur-3xl" />

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Particles */}
      {mounted &&
        particles.map((p, i) => (
          <span
            key={i}
            className="absolute bottom-[-10px] rounded-full"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                p.hue === 'electric'
                  ? 'oklch(0.75 0.17 245)'
                  : 'oklch(0.68 0.2 300)',
              boxShadow:
                p.hue === 'electric'
                  ? '0 0 8px 2px oklch(0.75 0.17 245 / 0.7)'
                  : '0 0 8px 2px oklch(0.68 0.2 300 / 0.7)',
              animation: `particle-rise ${p.duration}s linear ${p.delay}s infinite`,
              ['--drift' as string]: `${p.drift}px`,
            }}
          />
        ))}

      {/* top fade so content reads well */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
    </div>
  )
}
