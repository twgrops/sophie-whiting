import { Link } from 'react-router-dom'
import Container from '../components/ui/Container'

export default function NotFoundPage() {
  return (
    <section className="section-padding">
      <Container className="text-center">
        <h1 className="font-display text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-lg text-ink-700/80">
          Sorry — that page does not exist. Let us get you back on track.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-terracotta-500 px-6 py-3 font-medium text-white shadow-sm shadow-terracotta-500/20 transition-colors hover:bg-terracotta-600"
          >
            Back to home
          </Link>
        </div>
      </Container>
    </section>
  )
}
