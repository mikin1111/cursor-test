import { CheckCircle2, AlertTriangle, MoreVertical } from 'lucide-react'

interface RadarItem {
  id: number
  title: string
  status: 'Verified' | 'Warning'
  similarity: string
  time: string
  img: string
}

const copyrightRadar: RadarItem[] = [
  {
    id: 1,
    title: 'Neon Resonance #402',
    status: 'Verified',
    similarity: '4.2%',
    time: '2h ago',
    img: 'https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=120&h=120&fit=crop',
  },
  {
    id: 2,
    title: 'Digital Genesis',
    status: 'Warning',
    similarity: '89.4%',
    time: '5h ago',
    img: 'https://images.unsplash.com/photo-1735448213868-f3799176860f?w=120&h=120&fit=crop',
  },
  {
    id: 3,
    title: 'Abstract Form #12',
    status: 'Verified',
    similarity: '1.8%',
    time: '1d ago',
    img: 'https://images.unsplash.com/photo-1525605040681-e7aaee6ef0ed?w=120&h=120&fit=crop',
  },
]

export function AIRadarList() {
  return (
    <div className="p-6 rounded-card border border-border bg-card flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-h4-bold">AI radar</h3>
        <button className="p-1.5 rounded-lg hover:bg-secondary">
          <MoreVertical className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="space-y-4 flex-1">
        {copyrightRadar.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-[rgba(245,246,247,0.3)] transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 relative">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {item.status === 'Warning' && (
                <div className="absolute inset-0 bg-warning-light flex items-center justify-center backdrop-blur-[1px]">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate mb-0.5 text-sm">{item.title}</h4>
              <div className="flex items-center gap-2 mb-1">
                {item.status === 'Verified' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-green" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-warning" />
                )}
                <span
                  className={`text-2xs font-semibold tracking-tight ${
                    item.status === 'Verified' ? 'text-green' : 'text-warning'
                  }`}
                >
                  {item.status}
                </span>
                <span className="text-2xs text-muted-foreground font-semibold tracking-tight">
                  &bull; {item.time}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xs text-muted-foreground font-semibold tracking-tight">
                  Similarity:
                </span>
                <span
                  className={`text-2xs font-semibold ${
                    item.status === 'Verified' ? 'text-foreground' : 'text-warning'
                  }`}
                >
                  {item.similarity}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full py-2.5 rounded-lg border border-border text-2xs font-semibold hover:bg-secondary transition-colors">
        Analyze all scans
      </button>
    </div>
  )
}
