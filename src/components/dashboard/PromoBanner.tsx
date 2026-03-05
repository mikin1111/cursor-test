import { ArrowUpRight } from 'lucide-react'

export function PromoBanner() {
  return (
    <div className="p-8 rounded-card bg-primary text-primary-foreground relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[rgba(0,104,255,0.2)] rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
      <div className="relative z-10">
        <h3 className="text-2xl font-semibold mb-4 leading-tight">
          Secure your portfolio on-chain today
        </h3>
        <p className="text-[rgba(255,255,255,0.7)] mb-8 max-w-sm text-sm font-semibold">
          Establish authorship before publishing to prevent unauthorized copies and theft.
        </p>
        <button className="px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold text-xs hover:scale-105 transition-transform flex items-center gap-2">
          Protect assets
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
