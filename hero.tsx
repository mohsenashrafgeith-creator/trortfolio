'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { GlowButton } from '@/components/glow-button'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-20 pt-32 sm:px-6 lg:pt-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div className="order-2 lg:order-1">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <MapPin className="size-3.5 text-electric" />
              Cairo, Egypt
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Mohsen <span className="text-gradient animate-shimmer">Ghith</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-lg font-medium text-foreground/90 sm:text-xl">
              <span>Freelance Web Designer</span>
              <span className="h-1.5 w-1.5 rounded-full bg-violet" />
              <span>Frontend Developer</span>
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I craft modern, elegant, and responsive websites with clean
              interfaces and smooth experiences — building high-quality digital
              products for businesses and personal brands around the world.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GlowButton href="#portfolio">
                View My Work
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </GlowButton>
              <GlowButton href="#contact" variant="ghost">
                <Sparkles className="size-4 text-electric" />
                Hire Me
              </GlowButton>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">
              {[
                { value: 17, label: 'Years Young' },
                { value: 10, suffix: '+', label: 'Projects' },
                { value: 100, suffix: '%', label: 'Dedication' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl glass px-4 py-4 text-center"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-display text-2xl font-bold text-gradient sm:text-3xl"
                    />
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Right: portrait */}
        <div className="order-1 lg:order-2">
          <Reveal direction="left" delay={120}>
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,oklch(0.6_0.2_270_/_0.55),transparent_70%)] blur-2xl" />
              <div className="animate-float relative overflow-hidden rounded-[2rem] border border-white/10 glass p-2 shadow-[0_30px_80px_-30px_oklch(0.5_0.15_270_/_0.7)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/mohsen.jpg"
                    alt="Portrait of Mohsen Ghith, freelance web designer"
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

              {/* floating glass chips */}
              <div className="absolute -left-4 top-10 hidden rounded-2xl glass-strong px-4 py-3 sm:block">
                <p className="font-mono text-xs uppercase tracking-widest text-electric">
                  Available
                </p>
                <p className="text-sm font-medium">For freelance work</p>
              </div>
              <div className="absolute -bottom-4 -right-2 hidden rounded-2xl glass-strong px-4 py-3 sm:block">
                <p className="font-display text-lg font-bold text-gradient">
                  UI / UX
                </p>
                <p className="text-xs text-muted-foreground">Clean & modern</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none mt-16 flex justify-center lg:mt-10">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-electric" />
        </div>
      </div>
    </section>
  )
}

function Counter({
  value,
  suffix = '',
  className,
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) {
      setDisplay(value)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 1400
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setDisplay(Math.round(eased * value))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}
