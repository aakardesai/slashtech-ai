'use client'

import { useRef, useEffect, useState } from 'react'

export interface SignalData {
  id: string
  category: string
  title: string
  why: string
  action: string
  source: string
  sourceUrl: string
  time: string
}

export default function Signal({ signal }: { signal: SignalData }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className={`py-10 border-b border-border last:border-0 transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {/* Category tag */}
      <p className="font-sans text-xs font-semibold tracking-widest text-accent uppercase mb-3">
        {signal.category}
      </p>

      {/* Title */}
      <h2 className="font-serif text-2xl leading-snug text-foreground mb-4">
        {signal.title}
      </h2>

      {/* Why it matters */}
      <p className="font-sans text-[15px] leading-relaxed text-foreground/85 mb-4">
        {signal.why}
      </p>

      {/* What to do */}
      <p className="font-sans text-[15px] leading-relaxed text-foreground/70 italic mb-5">
        → {signal.action}
      </p>

      {/* Source + time */}
      <div className="flex items-center gap-2 font-sans text-xs text-muted">
        <a
          href={signal.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors duration-150"
        >
          {signal.source}
        </a>
        <span>·</span>
        <span>{signal.time}</span>
      </div>
    </article>
  )
}
