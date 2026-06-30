'use client'

import { useState, type FormEvent } from 'react'
import { Check, Mail, MapPin, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    // Simulated submission — wire up to your email service or API route.
    setTimeout(() => {
      setStatus('sent')
      ;(e.target as HTMLFormElement).reset()
      setTimeout(() => setStatus('idle'), 4000)
    }, 1200)
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great together"
        description="Have a project in mind? Send me a message and I'll get back to you soon."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Info */}
        <Reveal>
          <div className="flex h-full flex-col justify-between gap-8 rounded-3xl glass p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold">
                Get in touch
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                I&apos;m currently available for freelance work and happy to
                discuss your ideas.
              </p>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 text-electric ring-1 ring-inset ring-white/10">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    Email
                  </p>
                  <a
                    href="mailto:hello@mohsenghith.dev"
                    className="font-medium transition-colors hover:text-electric"
                  >
                    hello@mohsenghith.dev
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-violet/20 text-electric ring-1 ring-inset ring-white/10">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    Location
                  </p>
                  <p className="font-medium">Cairo, Egypt</p>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal direction="left">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl glass p-8"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="form-input"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="form-input"
                />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="form-input resize-none"
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status !== 'idle'}
              className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-6px_oklch(0.6_0.2_270_/_0.6)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-80 sm:w-auto"
            >
              <span className="absolute inset-0 -z-10 animate-shimmer bg-[linear-gradient(100deg,oklch(0.7_0.17_245),oklch(0.62_0.21_300)_55%,oklch(0.7_0.17_245))] bg-[length:200%_auto]" />
              {status === 'sent' ? (
                <>
                  <Check className="size-4" />
                  Message Sent
                </>
              ) : status === 'sending' ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-sm font-medium text-foreground/90">
        {label}
      </span>
      {children}
    </label>
  )
}
