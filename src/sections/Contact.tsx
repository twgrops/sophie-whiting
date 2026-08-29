import { FormEvent, useState } from 'react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="Get in touch"
          title="Book a free call — no pressure, just a friendly chat"
          description="Tell me a little about your business and what you need help with. I will get back to you within one working day."
        />

        <div className="mx-auto grid max-w-4xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-cream-100 p-8">
              <h3 className="font-display text-lg font-semibold">
                Prefer email?
              </h3>
              <a
                href="mailto:hello@sophiewhiting.co.uk"
                className="mt-3 block text-lg font-medium text-sage-700 transition-colors hover:text-sage-500"
              >
                hello@sophiewhiting.co.uk
              </a>
              <div className="mt-8 space-y-4 text-sm text-ink-700/80">
                <p>
                  <span className="font-medium text-ink-900">Location:</span>
                  <br />
                  Royal Leamington Spa, Warwickshire
                </p>
                <p>
                  <span className="font-medium text-ink-900">Service area:</span>
                  <br />
                  Remote across England. Local meetings in Leamington Spa,
                  Warwick, and Kenilworth.
                </p>
                <p>
                  <span className="font-medium text-ink-900">Response time:</span>
                  <br />
                  Within one working day
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="rounded-2xl border border-sage-300 bg-sage-100/50 p-8 text-center">
                <p className="font-display text-xl font-semibold text-ink-900">
                  Thank you — I have received your message!
                </p>
                <p className="mt-3 text-ink-700/80">
                  This is a placeholder form for now. In production, wire this
                  up to your email service or form backend. I will be in touch
                  soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-cream-200 bg-cream-50 p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-ink-900"
                    >
                      Your name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="mt-2 w-full rounded-xl border border-cream-200 bg-white px-4 py-3 text-ink-700 placeholder:text-ink-700/40 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-ink-900"
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="mt-2 w-full rounded-xl border border-cream-200 bg-white px-4 py-3 text-ink-700 placeholder:text-ink-700/40 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="business"
                    className="block text-sm font-medium text-ink-900"
                  >
                    Business type
                  </label>
                  <select
                    id="business"
                    name="business"
                    className="mt-2 w-full rounded-xl border border-cream-200 bg-white px-4 py-3 text-ink-700 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
                  >
                    <option value="sole-trader">Sole trader</option>
                    <option value="limited">Small limited company</option>
                    <option value="other">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-ink-900"
                  >
                    How can I help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-2 w-full resize-y rounded-xl border border-cream-200 bg-white px-4 py-3 text-ink-700 placeholder:text-ink-700/40 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
                    placeholder="Tell me a bit about your business and what you are looking for..."
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
