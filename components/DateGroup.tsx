import Signal, { type SignalData } from './Signal'

interface DateGroupProps {
  date: string
  signals: SignalData[]
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.getTime() === today.getTime()) return 'Today'
  if (date.getTime() === yesterday.getTime()) return 'Yesterday'

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export default function DateGroup({ date, signals }: DateGroupProps) {
  return (
    <section className="mb-2">
      <div className="py-6 border-b border-border">
        <p className="font-sans text-xs font-semibold tracking-widest uppercase text-muted">
          {formatDate(date)}
        </p>
      </div>
      <div>
        {signals.map((signal) => (
          <Signal key={signal.id} signal={signal} />
        ))}
      </div>
    </section>
  )
}
