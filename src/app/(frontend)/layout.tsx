import { Inter } from 'next/font/google'
import React from 'react'

import { PostHogAnalytics } from '@/components/PostHogAnalytics'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { getPayloadClient } from '@/lib/payload'

import './styles.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  description:
    'ICHRP Canada campaign to free all political prisoners in the Philippines.',
  title: 'Set Them Free | ICHRP Canada',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  let siteTitle = 'Set Them Free'
  let footerBlurb = 'Nobody should be imprisoned for their political beliefs.'
  let contactEmail: string | null = null
  let mainLinks: { href: string; label: string }[] | undefined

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
  } catch {
    // Draft scaffold can render without a live DB / seeded globals.
  }

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <PostHogAnalytics />
        <SiteHeader siteTitle={siteTitle} links={mainLinks} />
        <main className="flex-1">{children}</main>
        <SiteFooter siteTitle={siteTitle} blurb={footerBlurb} contactEmail={contactEmail} />
      </body>
    </html>
  )
}
