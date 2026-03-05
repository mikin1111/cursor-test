import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Search,
  History,
  ExternalLink,
  MoreVertical,
  ChevronRight,
  Zap,
  Filter,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react'

const logs = [
  {
    id: 1,
    title: 'Neon Resonance #402',
    status: 'Verified' as const,
    similarity: 4.2,
    time: '2 hours ago',
    type: 'Image',
    img: 'https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=80&h=80&fit=crop',
    blockchain: 'Polygon',
  },
  {
    id: 2,
    title: 'Digital Genesis',
    status: 'Flagged' as const,
    similarity: 89.4,
    time: '5 hours ago',
    type: 'Image',
    img: 'https://images.unsplash.com/photo-1735448213868-f3799176860f?w=80&h=80&fit=crop',
    blockchain: 'Base',
  },
  {
    id: 3,
    title: 'Abstract Form #12',
    status: 'Verified' as const,
    similarity: 1.8,
    time: '1 day ago',
    type: '3D render',
    img: 'https://images.unsplash.com/photo-1525605040681-e7aaee6ef0ed?w=80&h=80&fit=crop',
    blockchain: 'Polygon',
  },
  {
    id: 4,
    title: 'Neural Patterns',
    status: 'Verified' as const,
    similarity: 2.5,
    time: '3 days ago',
    type: 'AI art',
    img: 'https://images.unsplash.com/photo-1735448213868-f3799176860f?w=80&h=80&fit=crop',
    blockchain: 'Ethereum L2',
  },
  {
    id: 5,
    title: 'Cyber Bloom',
    status: 'Warning' as const,
    similarity: 65.2,
    time: '1 week ago',
    type: 'Animation',
    img: 'https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=80&h=80&fit=crop',
    blockchain: 'Polygon',
  },
]

function StatusBadge({ status }: { status: 'Verified' | 'Flagged' | 'Warning' }) {
  const styles = {
    Verified: 'bg-green-light text-green border-[rgba(43,194,135,0.2)]',
    Flagged: 'bg-[rgba(247,89,75,0.05)] text-destructive border-[rgba(247,89,75,0.2)]',
    Warning: 'bg-warning-light text-warning border-[rgba(255,148,71,0.2)]',
  }
  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1 rounded-full w-fit text-2xs font-semibold tracking-tight border ${styles[status]}`}
    >
      {status === 'Verified' ? (
        <CheckCircle2 className="w-3 h-3" />
      ) : (
        <ShieldAlert className="w-3 h-3" />
      )}
      {status}
    </div>
  )
}

function SimilarityBar({ value }: { value: number }) {
  const color =
    value > 60 ? 'bg-destructive' : value > 20 ? 'bg-warning' : 'bg-accent'
  const textColor =
    value > 60 ? 'text-destructive' : value > 20 ? 'text-warning' : 'text-foreground'

  return (
    <div className="space-y-1.5">
      <span className={`text-xs font-semibold ${textColor}`}>{value}%</span>
      <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export function CopyrightCenter() {
  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight mb-1">Copyright Center</h1>
          <p className="text-c1-regular">
            GuardArt AI is monitoring your creations across 12+ chains.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-card bg-accent text-accent-foreground font-semibold text-sm shadow-sm hover:opacity-90 transition-opacity w-fit">
          <Search className="w-4 h-4" />
          Full Web Scan
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-card border border-border bg-card shadow-sm space-y-4 group">
          <div className="w-12 h-12 rounded-card bg-accent-light flex items-center justify-center border border-[rgba(0,104,255,0.2)] group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">156</h3>
            <p className="text-xs font-semibold text-muted-foreground tracking-tight">
              Total protections
            </p>
          </div>
          <div className="pt-2 flex items-center gap-1.5 text-green font-semibold text-xs bg-green-light px-2 py-1 rounded-full w-fit">
            <ArrowUpRight className="w-3 h-3" />
            +12 this month
          </div>
        </div>

        <div className="p-6 rounded-card border border-border bg-card shadow-sm space-y-4 group">
          <div className="w-12 h-12 rounded-card bg-warning-light flex items-center justify-center border border-[rgba(255,148,71,0.2)] group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-6 h-6 text-warning" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">4</h3>
            <p className="text-xs font-semibold text-muted-foreground tracking-tight">
              Similarity alerts
            </p>
          </div>
          <div className="pt-2 flex items-center gap-1.5 text-warning font-semibold text-xs bg-warning-light px-2 py-1 rounded-full w-fit">
            <ShieldAlert className="w-3 h-3" />
            Needs Review
          </div>
        </div>

        <div className="p-6 rounded-card border border-border bg-card shadow-sm space-y-4 group">
          <div className="w-12 h-12 rounded-card bg-secondary flex items-center justify-center border border-border group-hover:scale-110 transition-transform">
            <History className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">2.4k</h3>
            <p className="text-xs font-semibold text-muted-foreground tracking-tight">
              Scans completed
            </p>
          </div>
          <div className="pt-2 flex items-center gap-1.5 text-primary font-semibold text-xs bg-secondary px-2 py-1 rounded-full w-fit">
            <Zap className="w-3 h-3" />
            24/7 monitoring
          </div>
        </div>
      </div>

      {/* Monitoring Logs Table */}
      <div className="rounded-card border border-border bg-card overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[rgba(245,246,247,0.3)]">
          <h3 className="text-h4-bold text-foreground">Monitoring Activity Logs</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search logs..."
                className="pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-xs focus:ring-1 focus:ring-accent outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card text-xs font-semibold hover:bg-muted transition-all">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[rgba(245,246,247,0.1)]">
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Asset
                </th>
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Similarity score
                </th>
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Blockchain
                </th>
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Last scan
                </th>
                <th className="px-6 py-4 text-2xs font-semibold tracking-tight text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {logs.map((log) => (
                <tr
                  key={log.id}
                  className="hover:bg-[rgba(245,246,247,0.3)] transition-colors group"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={log.img}
                          alt={log.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-0.5">
                          {log.title}
                        </p>
                        <span className="text-2xs font-semibold tracking-tight text-muted-foreground">
                          {log.type}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={log.status} />
                  </td>
                  <td className="px-6 py-5">
                    <SimilarityBar value={log.similarity} />
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          log.blockchain === 'Polygon' ? 'bg-accent' : 'bg-primary'
                        }`}
                      />
                      {log.blockchain}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-xs text-muted-foreground font-medium">
                    {log.time}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg border border-border hover:bg-secondary transition-all">
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button className="p-2 rounded-lg border border-border hover:bg-secondary transition-all">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-[rgba(245,246,247,0.1)] border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground font-medium">
            Showing 5 of 156 protections
          </p>
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-card disabled:opacity-50"
              disabled
            >
              Previous
            </button>
            <button className="px-4 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-card">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="p-8 rounded-card bg-accent text-accent-foreground relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="relative z-10 max-w-lg">
          <h3 className="text-2xl font-semibold mb-2">Detected an infringement?</h3>
          <p className="text-[rgba(255,255,255,0.8)] text-sm font-medium">
            Use our legal support tools to generate an automated DMCA takedown notice or verify
            authorship in secondary marketplaces.
          </p>
        </div>
        <button className="relative z-10 px-8 py-4 rounded-full bg-white text-accent font-semibold hover:scale-105 transition-transform shadow-xl flex items-center gap-2 whitespace-nowrap">
          Start takedown request
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
