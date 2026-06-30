import { Code2, Globe2, Rocket } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    text: 'Readable, maintainable, and structured front-end code.',
  },
  {
    icon: Globe2,
    title: 'Global Clients',
    text: 'Building for businesses and personal brands worldwide.',
  },
  {
    icon: Rocket,
    title: 'Always Learning',
    text: 'Continuously mastering modern web technologies.',
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6">
      <SectionHeading
        align="left"
        eyebrow="About Me"
        title="A passionate young developer crafting premium web experiences"
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            <p>
              I&apos;m{' '}
              <span className="font-medium text-foreground">Mohsen Ghith</span>,
              a 17-year-old freelance web designer and frontend developer based
              in Cairo, Egypt. I love turning ideas into modern, elegant, and
              fully responsive websites with clean user interfaces and smooth,
              delightful user experiences.
            </p>
            <p>
              My foundation started with{' '}
              <span className="font-medium text-foreground">C++</span> and{' '}
              <span className="font-medium text-foreground">HTML</span>, and I&apos;m
              continuously expanding my skill set across modern web development
              to deliver high-quality websites for clients around the world.
            </p>
            <p>
              My goal is simple: to become a successful freelance web designer
              and deliver professional, polished websites that help businesses
              and personal brands stand out.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 120} direction="left">
              <div className="group flex items-start gap-4 rounded-2xl glass p-5 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 text-electric ring-1 ring-inset ring-white/10">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
