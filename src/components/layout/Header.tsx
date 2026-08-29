import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navItems } from '../../data/navigation'
import Button from '../ui/Button'
import Container from '../ui/Container'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-cream-200/80 bg-cream-50/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link
          to="/"
          className="font-display text-xl font-semibold text-ink-900 transition-colors hover:text-sage-700"
          onClick={closeMenu}
        >
          Sophie Whiting
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-sage-700"
            >
              {item.label}
            </a>
          ))}
          <Button href="#contact" size="sm">
            Book a free call
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-ink-700 hover:bg-cream-200 lg:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </Container>

      {menuOpen && (
        <nav
          className="border-t border-cream-200 bg-cream-50 px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-base font-medium text-ink-700 hover:bg-cream-200"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button href="#contact" className="w-full" onClick={closeMenu}>
                Book a free call
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
