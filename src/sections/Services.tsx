import Card from '../components/ui/Card'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { services, softwareTools } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="What I do"
          title="Bookkeeping and the admin you would rather not do"
          description="I am not an accountant. What I do offer is accurate, organised bookkeeping and friendly VA support that keeps your business running smoothly."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id}>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-ink-700/80">{service.description}</p>
              <ul className="mt-5 space-y-2">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-500"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-cream-100 px-6 py-8 text-center md:px-10">
          <p className="text-sm font-medium uppercase tracking-wider text-sage-700">
            Software I work with
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {softwareTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
