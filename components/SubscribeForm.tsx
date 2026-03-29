'use client'

import { useState } from 'react'

export default function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    // Placeholder — wire to your email provider
    setStatus('success')
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      {status === 'success' ? (
        <p className="font-sans text-sm text-foreground/60">
          You're in. Signals land daily.
        </p>
      ) : (
        <div className="flex gap-2 flex-wrap">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="font-sans text-sm bg-transparent border-b border-border focus:border-foreground outline-none py-1 pr-2 text-foreground placeholder:text-muted transition-colors duration-150 flex-1 min-w-0"
          />
          <button
            type="submit"
            className="font-sans text-sm text-accent hover:text-foreground transition-colors duration-150 whitespace-nowrap"
          >
            Subscribe →
          </button>
        </div>
      )}
    </form>
  )
}
