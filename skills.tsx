'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const skills = [
  {
    name: 'C++',
    level: 80,
    note: 'Strong programming & logic foundation',
  },
  {
    name: 'HTML',
    level: 90,
    note: 'Semantic, accessible markup',
  },
  {
    name: 'Modern Web Development',
    level: 55,
    note: 'CSS, JavaScript & frameworks — actively learning',
  },
]

const stack = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'C++',
  'Responsive Design',
  'UI / UX',
  'Glassmorphism',
  'Animations',
  'Git',
  'Figma',
]

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Skills"
        title="The tools and technologies I work with"
        description="A growing toolkit focused on building clean, modern, and high-performing websites."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="space-y-7">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 100}>
              <SkillBar {...skill} />
            </Reveal>
          ))}
        </div>

        <Reveal direction="left">
          <div className="flex h-full flex-col justify-center rounded-3xl glass p-8">
            <h3 className="font-display text-xl font-semibold">Tech Stack</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Technologies I use and continue to explore.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {stack.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-electric/50 hover:text-electric"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function SkillBar({
  name,
  level,
  note,
}: {
  name: string
  level: number
  note: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between">
        <span className="font-display font-semibold">{name}</span>
        <span className="font-mono text-sm text-electric">{level}%</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-electric to-violet shadow-[0_0_16px_-2px_oklch(0.65_0.2_270)] transition-[width] duration-1000 ease-out"
          style={{ width: active ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}
