'use client'

import { useEffect } from 'react'
import { reportLeadOnce } from '@/lib/track'

/** Tells the ad and analytics tools that an enquiry was completed. Renders nothing. */
export function ReportLead() {
  useEffect(() => {
    // Give the tags a moment to load before reporting.
    const id = setTimeout(reportLeadOnce, 800)
    return () => clearTimeout(id)
  }, [])
  return null
}
