'use client'

import Link from 'next/link'
import React, { useState } from 'react'

const FALLBACK_LINKS = [
  { href: '/learn', label: 'Learn' },
  { href: '/act', label: 'Act' },
  { href: '/adopt', label: 'Adopt' },
  { href: '/write', label: 'Write' },
  { href: '/join', label: 'Join' },
  { href: '/resources', label: 'Resources' },
]

type NavLink = { href: string; label: string }

export function SiteHeader({
  siteTitle = 'Set Them Free',
  links = FALLBACK_LINKS,
  transparent = false,
}: {
  siteTitle?: string
  links?: NavLink[]
  transparent?: boolean
}) {
  const [open, setOpen] = useState(false)
  const nav = links?.length ? links : FALLBACK_LINKS

  return (
    <header
      className={[
        'top-0 z-50 w-full border-b transition',
        transparent
          ? 'fixed border-transparent bg-transparent'
          : 'sticky border-gray-200 bg-white/95 backdrop-blur',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span
            className={[
              'text-2xl font-extrabold italic tracking-tight',
              transparent ? 'text-gray-100' : 'text-gray-700',
            ].join(' ')}
          >
            {siteTitle}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={[
                'text-base font-medium transition hover:text-red-600',
                transparent ? 'text-gray-100 hover:text-red-300' : 'text-gray-600',
              ].join(' ')}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.canadahelps.org/en/dn/m/50517/donation"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-base font-medium text-white shadow-sm transition hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Donate
          </a>
        </nav>

        <button
          type="button"
          className={[
            'inline-flex items-center justify-center rounded-md p-2 md:hidden',
            transparent ? 'text-gray-100' : 'text-gray-700',
          ].join(' ')}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-gray-200 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-red-600"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.canadahelps.org/en/dn/m/50517/donation"
              className="mt-2 block rounded-md bg-red-600 px-3 py-2 text-center text-base font-medium text-white hover:bg-red-500"
            >
              Donate
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
