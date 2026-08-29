import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

const strengths = [
  'Accountancy practice experience supporting multiple clients',
  'Purchase ledger background in a high-volume environment',
  'Calm communicator — phone, email, and client calls',
  'GDPR-aware — accurate records kept securely',
  'Creates SOPs and process improvements that actually help',
]

export default function AboutMe() {
  return (
    <section id="about" className="section-padding bg-white">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About me"
              title="A bit about me — and why I do this"
              align="left"
            />
            <div className="space-y-4 text-ink-700/90 leading-relaxed">
              <p>
                I am Sophie, a bookkeeper and virtual assistant based in Royal
                Leamington Spa. For the past few years, I have worked as a
                Payroll Administrator and Bookkeeper at an accountancy practice
                here in town — supporting multiple clients with payroll,
                bookkeeping, and finance administration.
              </p>
              <p>
                Before that, I worked in purchase ledger for a national
                wholesaler (processing supplier invoices, payment runs, and
                month-end reporting) and in customer service for a well-known
                retail brand — handling enquiries by phone, email, and live
                chat. That mix of finance and people skills is what I bring to
                every client relationship.
              </p>
              <p>
                I have recently completed Payroll Administrator training, and I
                am now working independently — offering the same organised,
                approachable support directly to sole traders and small
                businesses. I work remotely across England, and I am happy to
                meet locally in Leamington Spa, Warwick, and Kenilworth.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-cream-100 p-8">
            <h3 className="font-display text-xl font-semibold">
              What you can expect from me
            </h3>
            <ul className="mt-6 space-y-4">
              {strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-3 text-ink-700"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                    <svg
                      className="h-4 w-4"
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
                  </span>
                  {strength}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-cream-200 bg-white p-5 text-sm text-ink-700/80">
              <p className="font-medium text-ink-900">What I am here for</p>
              <p className="mt-2">
                I am a bookkeeper and VA — not an accountant. I am here for
                bookkeeping and admin support.
              </p>
            </div>

            <p className="mt-6 text-sm italic text-ink-700/70">
              When I am not working, you will usually find me reading, crafting,
              or planning my next trip with a camera in hand.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
