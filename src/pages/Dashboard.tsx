import { Clock, Zap } from 'lucide-react'
import { StatsGrid } from '../components/dashboard/StatsGrid'
import { EarningsChart } from '../components/dashboard/EarningsChart'
import { AIRadarList } from '../components/dashboard/AIRadarList'
import { PromoBanner } from '../components/dashboard/PromoBanner'
import { RecentActivity } from '../components/dashboard/RecentActivity'

export function Dashboard() {
  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight mb-1">Portfolio overview</h2>
          <p className="text-c1-regular">Real-time performance and copyright monitoring.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card hover:bg-secondary transition-colors text-sm font-medium">
            <Clock className="w-4 h-4" />
            Activity log
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:opacity-90 transition-opacity text-sm font-medium shadow-sm">
            <Zap className="w-4 h-4" />
            Quick mint
          </button>
        </div>
      </div>

      {/* Stats KPI Row */}
      <StatsGrid />

      {/* Chart + Radar Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <EarningsChart />
        </div>
        <div className="lg:col-span-4">
          <AIRadarList />
        </div>
      </div>

      {/* Promo + Activity Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PromoBanner />
        <RecentActivity />
      </div>
    </div>
  )
}
