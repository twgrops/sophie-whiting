import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { audienceGroups } from '../data/whoIHelp'

export default function WhoIHelp() {
  return (
    <section id="who-i-help" className="section-padding bg-cream-100">
      <Container>
        <SectionHeading
          eyebrow="Who I help"
          title="Small businesses who want a real person, not a faceless firm"
          description="If you are a sole trader or running a small limited company — and you want someone friendly, organised, and England-based — I would love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {audienceGroups.map((group) => (
            <Card key={group.id}>
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <p className="mt-3 text-ink-700/80">{group.description}</p>
              <ul className="mt-5 space-y-2">
                {group.points.map((point) => (
                  <li
                    key={point}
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
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
