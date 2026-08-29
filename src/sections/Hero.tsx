import Button from '../components/ui/Button'
import Container from '../components/ui/Container'

export default function Hero() {
  return (
    <section className="section-padding overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-sage-700">
              Bookkeeper & Virtual Assistant · Royal Leamington Spa
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-[3.25rem]">
              Hi, I am Sophie — bookkeeping and VA admin support to keep your
              business running smoothly.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-700/90">
              I have spent the last few years in accountancy practice
              supporting small businesses — and now I am bringing that
              experience directly to clients as a freelance bookkeeper and
              virtual assistant. No corporate jargon, no fuss — just reliable
              help from someone who genuinely cares about getting it right.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href="#contact" size="lg">
                Book a free call
              </Button>
              <Button href="#services" variant="ghost" size="lg">
                See what I can help with
              </Button>
            </div>
            <p className="mt-6 text-sm text-ink-700/70">
              Based in Leamington Spa · Remote across the UK · Happy to meet
              locally in Warwick and Kenilworth
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-sage-100" />
            <img
              src="/sophie-whiting.png"
              alt="Sophie Whiting smiling in a tulip field"
              className="relative aspect-[4/5] w-full rounded-3xl border border-cream-200 object-cover object-center shadow-lg"
              width={800}
              height={1000}
              fetchPriority="high"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
