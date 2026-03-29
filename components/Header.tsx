export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-content mx-auto px-6 py-4 flex items-baseline justify-between">
        <div className="font-serif text-xl tracking-tight">
          <span className="text-accent">/</span>
          <span>tech.ai</span>
        </div>
        <p className="font-sans text-sm text-muted tracking-wide">
          Cut the noise.
        </p>
      </div>
    </header>
  )
}
