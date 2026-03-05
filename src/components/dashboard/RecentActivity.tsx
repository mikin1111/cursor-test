import { ExternalLink } from 'lucide-react'

interface Sale {
  id: number
  name: string
  price: string
  buyer: string
  date: string
}

const recentSales: Sale[] = [
  { id: 1, name: 'Prism Flux', price: '0.45 ETH', buyer: '0x8f...2e4d', date: 'Oct 12' },
  { id: 2, name: 'Cyber Bloom', price: '1.20 ETH', buyer: '0x31...9a12', date: 'Oct 10' },
  { id: 3, name: 'Void Walker', price: '0.80 ETH', buyer: '0x12...f33c', date: 'Oct 08' },
]

export function RecentActivity() {
  return (
    <div className="p-6 rounded-card border border-border bg-card">
      <h3 className="text-h4-bold mb-6">Recent activity</h3>
      <div className="space-y-4">
        {recentSales.map((sale) => (
          <div
            key={sale.id}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-[rgba(245,246,247,0.5)] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-semibold text-xs">
                {sale.name[0]}
              </div>
              <div>
                <h4 className="font-semibold text-sm">{sale.name}</h4>
                <p className="text-2xs text-muted-foreground font-semibold">
                  {sale.buyer} &bull; {sale.date}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-accent">{sale.price}</div>
              <div className="text-2xs text-muted-foreground font-semibold flex items-center justify-end gap-1">
                <ExternalLink className="w-3 h-3" />
                Explorer
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
