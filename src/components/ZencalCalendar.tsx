'use client'

import { useEffect } from 'react'

export default function ZencalCalendar() {
  useEffect(() => {
    const existing = document.getElementById('zencal-js')
    if (existing) existing.remove()

    const script = document.createElement('script')
    script.id = 'zencal-js'
    script.src = 'https://app.zencal.io/js/embed.js'
    script.setAttribute('data-cookieconsent', 'ignore')
    document.body.appendChild(script)

    return () => {
      document.getElementById('zencal-js')?.remove()
    }
  }, [])

  return (
    <div
      data-type="u"
      data-owner="krzysztofwnek"
      data-slug="30-minutowa-diagnoza"
      data-primary="#083E66"
      data-secondary="#F7B897"
      data-avatar="https://meetendly.fra1.digitaloceanspaces.com/profile-images/ERm0SjnSTMcmJD9y6SqlrgZfpNUtAPdc1d9ce4-5f29-4fec-bcf3-8d7af42d7154.jpg"
      data-lang="pl"
      data-ampm="0"
      data-hide-details="1"
      className="zencal-embed"
    />
  )
}
