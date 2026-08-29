import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { pricingNote, pricingTiers } from '../data/pricing'

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-cream-100">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          description="No hidden fees, no lengthy contracts to start. Here is a rough guide — every business is different, so I will always tailor a quote to you."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.id} highlighted={tier.highlighted}>
              {tier.highlighted && (
                <span className="mb-4 inline-block rounded-full bg-sage-100 px-3 py-1 text-xs font-medium text-sage-700">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-semibold">{tier.name}</h3>
              <p className="mt-4">
                <span className="text-sm text-ink-700/70">from </span>
                <span className="font-display text-4xl font-semibold text-ink-900">
                  {tier.priceFrom}
                </span>
                <span className="text-sm text-ink-700/70">
                  {tier.priceUnit ?? '/month'}
                </span>
              </p>
              {tier.priceAlt && (
                <p className="mt-2 text-sm text-sage-700">{tier.priceAlt}</p>
              )}
              <p className="mt-4 text-sm text-ink-700/80">{tier.description}</p>
              <ul className="mt-6 space-y-3 border-t border-cream-200 pt-6">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-ink-700/80">
          {pricingNote}
        </p>

        <div className="mt-8 text-center">
          <Button href="#contact">Get a personalised quote</Button>
        </div>
      </Container>
    </section>
  )
}
