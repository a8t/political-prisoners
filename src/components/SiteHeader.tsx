import Link from 'next/link'
import React from 'react'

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
}: {
  siteTitle?: string
  links?: NavLink[]
}) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" href="/">
          {siteTitle}
        </Link>
        <nav aria-label="Main" className="site-header__nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
