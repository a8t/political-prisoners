import React from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { getPayloadClient } from '@/lib/payload'

import './styles.css'

export const metadata = {
  description:
    'ICHRP Canada campaign to free all political prisoners in the Philippines.',
  title: 'Set Them Free',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  let siteTitle = 'Set Them Free'
  let footerBlurb =
    'ICHRP Canada — campaign to free all political prisoners in the Philippines.'
  let contactEmail: string | null = null
  let mainLinks:
    | { href: string; label: string }[]
    | undefined
  let footerLinks:
    | { href: string; label: string }[]
    | undefined

  try {
    const payload = await getPayloadClient()
    const [settings, navigation] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', depth: 0 }),
      payload.findGlobal({ slug: 'navigation', depth: 0 }),
    ])

    siteTitle = settings.siteTitle || siteTitle
    footerBlurb = settings.footerBlurb || footerBlurb
    contactEmail = settings.contactEmail || null
    mainLinks = navigation.main?.map((item) => ({
      href: item.href,
      label: item.label,
    }))
    footerLinks = navigation.footer?.map((item) => ({
      href: item.href,
      label: item.label,
    }))
  } catch {
    // Draft scaffold can render without a live DB / seeded globals.
  }

  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <SiteHeader siteTitle={siteTitle} links={mainLinks} />
          <main>{children}</main>
          <SiteFooter blurb={footerBlurb} contactEmail={contactEmail} links={footerLinks} />
        </div>
      </body>
    </html>
  )
}
