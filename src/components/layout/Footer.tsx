import Container from '../ui/Container'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-cream-200 bg-cream-100 py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold text-ink-900">
              Sophie Whiting
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700/80">
              Bookkeeper & virtual assistant based in Royal Leamington Spa.
              Supporting sole traders and small businesses across England.
            </p>
          </div>

          <div className="text-sm text-ink-700/80">
            <p className="font-medium text-ink-900">Get in touch</p>
            <a
              href="mailto:hello@sophiewhiting.co.uk"
              className="mt-2 block transition-colors hover:text-sage-700"
            >
              hello@sophiewhiting.co.uk
            </a>
            <p className="mt-4">
              Royal Leamington Spa, Warwickshire
              <br />
              Remote across England · Local meetings welcome
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-cream-200 pt-8 text-xs text-ink-700/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sophie Whiting. All rights reserved.</p>
          <p>
            Bookkeeping & admin support only — not an accountant.
          </p>
        </div>
      </Container>
    </footer>
  )
}
