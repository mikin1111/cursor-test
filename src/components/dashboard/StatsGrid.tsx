import { TrendingUp, Layers, ShieldCheck, Users, ArrowUpRight, type LucideIcon } from 'lucide-react'

interface StatCard {
  label: string
  value: string
  change: string
  icon: LucideIcon
  iconColor: string
}

const stats: StatCard[] = [
  { label: 'Total Earnings', value: '$12,402.50', change: '+12.5%', icon: TrendingUp, iconColor: 'text-accent' },
  { label: 'Minted NFTs', value: '48', change: '+2', icon: Layers, iconColor: 'text-primary' },
  { label: 'Verified Proofs', value: '156', change: '+12', icon: ShieldCheck, iconColor: 'text-green' },
  { label: 'Profile Views', value: '4.2k', change: '+850', icon: Users, iconColor: 'text-warning' },
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="p-6 rounded-card border border-border bg-card shadow-sm hover:shadow-card transition-shadow group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 rounded-lg bg-secondary group-hover:bg-accent-light transition-colors">
              <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
            </div>
            <span className="text-2xs font-semibold text-green flex items-center gap-1 bg-green-light px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" />
              {stat.change}
            </span>
          </div>
          <div className="text-2xl font-semibold mb-1 tracking-tight">{stat.value}</div>
          <div className="text-xs text-muted-foreground font-semibold">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
