import Image from 'next/image'
import { ArrowUpRight, Eye } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const projects = [
  {
    title: 'Modern Gym Website',
    description:
      'A bold, energetic website for a fitness brand with class schedules and membership plans.',
    image: '/images/project-gym.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Car Wash Website',
    description:
      'A sleek service website with online booking and a premium, glossy aesthetic.',
    image: '/images/project-carwash.png',
    tech: ['HTML', 'CSS', 'Responsive'],
  },
  {
    title: 'Digital Art Gallery',
    description:
      'An elegant gallery to showcase digital artworks with a refined, minimal layout.',
    image: '/images/project-gallery.png',
    tech: ['HTML', 'CSS', 'UI Design'],
  },
  {
    title: 'Restaurant Website',
    description:
      'A sophisticated dining website with menus, reservations, and warm visuals.',
    image: '/images/project-restaurant.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
]

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Portfolio"
        title="Selected work & concepts"
        description="A collection of projects that reflect my design sensibility and attention to detail."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 120}>
            <article className="group relative h-full overflow-hidden rounded-3xl glass p-3 transition-all duration-500 hover:-translate-y-2 hover:border-electric/40">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-center gap-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric to-violet px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg"
                  >
                    Live Demo
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-full glass-strong px-4 py-2 text-xs font-semibold text-foreground"
                  >
                    <Eye className="size-3.5" />
                    Details
                  </a>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
