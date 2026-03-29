import SubscribeForm from './SubscribeForm'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-16 mb-8">
      <div className="max-w-content mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg">
              <span className="text-accent">/</span>tech.ai
            </p>
            <p className="font-sans text-sm text-muted mt-1">Cut the noise.</p>
          </div>
          <div className="sm:max-w-xs w-full">
            <p className="font-sans text-sm text-foreground/70 mb-2">
              Daily signals, free. No noise.
            </p>
            <SubscribeForm />
          </div>
        </div>
        <p className="font-sans text-xs text-muted mt-10">
          © {new Date().getFullYear()} /tech.ai
        </p>
      </div>
    </footer>
  )
}
