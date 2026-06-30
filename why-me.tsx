import {
  Gauge,
  GraduationCap,
  PenTool,
  ScanEye,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const reasons = [
  {
    icon: PenTool,
    title: 'Clean Design',
    text: 'Minimal, modern layouts with a sharp eye for visual hierarchy.',
  },
  {
    icon: Gauge,
    title: 'Fast Performance',
    text: 'Optimized, lightweight pages that load quickly and feel instant.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Layouts',
    text: 'Flawless experiences across mobile, tablet, and desktop.',
  },
  {
    icon: Sparkles,
    title: 'Modern UI',
    text: 'Trendy, premium interfaces with glassmorphism and smooth motion.',
  },
  {
    icon: ScanEye,
    title: 'Attention to Detail',
    text: 'Pixel-perfect execution down to the smallest interaction.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    text: 'Always adopting the latest tools and best practices.',
  },
]

export function WhyMe() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Why Work With Me"
        title="Built on craft, speed, and care"
        description="What you can expect when we work together on your next website."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border glass sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => (
          <Reveal key={reason.title} delay={(i % 3) * 90}>
            <div className="group relative h-full bg-card/20 p-8 transition-colors duration-300 hover:bg-card/50">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric/20 to-violet/20 text-electric ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-110">
                <reason.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {reason.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
