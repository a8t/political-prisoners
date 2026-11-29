import Link from 'next/link'
import React from 'react'

type NavLink = { href: string; label: string }

export function SiteFooter({
  blurb = 'ICHRP Canada — campaign to free all political prisoners in the Philippines.',
  links = [
    { href: '/privacy', label: 'Privacy' },
    { href: '/resources', label: 'Resources' },
    { href: '/admin', label: 'Editor login' },
  ],
  contactEmail,
}: {
  blurb?: string
  links?: NavLink[]
  contactEmail?: string | null
}) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>{blurb}</p>
        {contactEmail ? (
          <p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        ) : null}
        <nav aria-label="Footer" className="site-footer__nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
