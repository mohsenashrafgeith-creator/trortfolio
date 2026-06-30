import {
  Briefcase,
  Dumbbell,
  LayoutTemplate,
  RefreshCw,
  User,
  UtensilsCrossed,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const services = [
  {
    icon: Briefcase,
    title: 'Business Websites',
    text: 'Professional sites that build trust and convert visitors into customers.',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Pages',
    text: 'High-impact, conversion-focused pages for products and campaigns.',
  },
  {
    icon: User,
    title: 'Portfolio Websites',
    text: 'Elegant personal sites that showcase your work and personality.',
  },
  {
    icon: Dumbbell,
    title: 'Gym Websites',
    text: 'Bold, energetic websites with class schedules and membership flows.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant Websites',
    text: 'Appetizing designs with menus, reservations, and location details.',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesign',
    text: 'Modernizing outdated websites with fresh, responsive design.',
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Services"
        title="What I can build for you"
        description="Tailored web design and development services crafted to elevate your brand online."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={(i % 3) * 100}>
            <article className="group relative h-full overflow-hidden rounded-3xl glass p-7 transition-all duration-300 hover:-translate-y-2 hover:border-electric/40">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,oklch(0.6_0.2_270_/_0.35),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <span className="grid h-13 w-13 place-items-center rounded-2xl bg-gradient-to-br from-electric/20 to-violet/20 text-electric ring-1 ring-inset ring-white/10">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
