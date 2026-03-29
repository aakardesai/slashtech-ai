import Header from '@/components/Header'
import DateGroup from '@/components/DateGroup'
import Footer from '@/components/Footer'
import signalsData from '@/data/signals.json'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-content mx-auto px-6 pt-4 pb-8">
        {signalsData.map((group) => (
          <DateGroup
            key={group.date}
            date={group.date}
            signals={group.signals}
          />
        ))}
      </main>

      <Footer />
    </div>
  )
}
