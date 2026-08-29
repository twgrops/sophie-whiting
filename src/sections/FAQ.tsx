import { useState } from 'react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { faqItems } from '../data/faq'

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null)

  return (
    <section id="faq" className="section-padding bg-cream-100">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions you might have"
          description="If something is not covered here, just ask — I am always happy to chat."
        />

        <div className="mx-auto max-w-3xl divide-y divide-cream-200 rounded-2xl border border-cream-200 bg-white">
          {faqItems.map((item) => {
            const isOpen = openId === item.id

            return (
              <div key={item.id}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream-50"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="font-medium text-ink-900">
                    {item.question}
                  </span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-sage-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-ink-700/90 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
