import type { ReactNode } from 'react'
import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { whyPickMeReasons } from '../data/whyPickMe'

const icons: Record<string, ReactNode> = {
  personal: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  ),
  experience: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
    />
  ),
  communication: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  ),
  reliable: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    />
  ),
  software: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  ),
  processes: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  ),
}

export default function WhyPickMe() {
  return (
    <section id="why-pick-me" className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="Why pick me"
          title="Friendly support from someone who actually does the work"
          description="I am new to freelancing — but I am not new to bookkeeping and admin. Here is what you get when you work with me."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {whyPickMeReasons.map((reason) => (
            <Card key={reason.id}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {icons[reason.id]}
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700/80">
                {reason.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
