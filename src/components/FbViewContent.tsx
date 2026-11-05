'use client'

import { useEffect } from 'react'

declare global {
  interface Window { fbq?: (...args: unknown[]) => void }
}

export default function FbViewContent() {
  useEffect(() => {
    window.fbq?.('track', 'ViewContent')
  }, [])
  return null
}
