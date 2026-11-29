'use client'

import posthog from 'posthog-js'
import { useEffect } from 'react'

/**
 * Client-side PostHog for the public site only.
 * Mount from `(frontend)/layout` so Payload `/admin` never loads the SDK.
 *
 * Env-specific keys: set distinct `NEXT_PUBLIC_POSTHOG_KEY` /
 * `NEXT_PUBLIC_POSTHOG_HOST` per Vercel environment (Production / Preview /
 * Development) so preview and local traffic never hit the prod project.
 */
export function PostHogAnalytics() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
    if (!key) return

    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      // Enables capture_pageview: 'history_change' for App Router navigations
      defaults: '2026-08-30',
    })
  }, [])

  return null
}
