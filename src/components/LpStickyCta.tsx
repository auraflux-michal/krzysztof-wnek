'use client'

import { useEffect, useState } from 'react'

// Shown on mobile once the hero is scrolled past, hidden while the calendar is on screen.
export default function LpStickyCta({ heroId, targetId, label }: { heroId: string; targetId: string; label: string }) {
  const [heroVisible, setHeroVisible] = useState(true)
  const [targetVisible, setTargetVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(heroId)
    const target = document.getElementById(targetId)
    if (!hero || !target) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) setHeroVisible(e.isIntersecting)
        if (e.target === target) setTargetVisible(e.isIntersecting)
      })
    })
    io.observe(hero)
    io.observe(target)
    return () => io.disconnect()
  }, [heroId, targetId])

  const show = !heroVisible && !targetVisible

  return (
    <div className={`lp-sticky${show ? ' show' : ''}`} aria-hidden={!show}>
      <a href={`#${targetId}`} className="btn btn-teal" tabIndex={show ? 0 : -1}>
        {label} <span className="arrow">→</span>
      </a>
    </div>
  )
}
