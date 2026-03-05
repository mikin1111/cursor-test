import { useState } from 'react'
import {
  ShieldCheck,
  ExternalLink,
  Share2,
  Twitter,
  Layers,
  CheckCircle2,
  Copy,
  Clock,
  Zap,
  Filter,
  LayoutGrid,
  Menu,
  ChevronRight,
} from 'lucide-react'

const artworks = [
  { id: 1, title: 'Neon Resonance #402', type: 'Digital art', img: 'https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=600&h=600&fit=crop', price: '0.45 ETH', tab: 'Created' },
  { id: 2, title: 'Abstract Flow #12', type: 'Generative', img: 'https://images.unsplash.com/photo-1525605040681-e7aaee6ef0ed?w=600&h=600&fit=crop', price: '0.20 ETH', tab: 'Created' },
  { id: 7, title: 'Cyber Pulse', type: '3D Art', img: 'https://images.unsplash.com/photo-1672224745027-9dfba9cea8ff?w=600&h=600&fit=crop', price: '0.75 ETH', tab: 'Created' },
  { id: 8, title: 'Geometric Flux', type: 'Vector', img: 'https://images.unsplash.com/photo-1767482712650-8e52fbf8ca0d?w=600&h=600&fit=crop', price: '0.30 ETH', tab: 'Created' },
  { id: 9, title: 'Bio-Digital Bloom', type: 'AI Art', img: 'https://images.unsplash.com/photo-1759392658577-4324fb89b991?w=600&h=600&fit=crop', price: '1.10 ETH', tab: 'Created' },
  { id: 3, title: 'Cyber Genesis', type: '3D render', img: 'https://images.unsplash.com/photo-1735448213868-f3799176860f?w=600&h=600&fit=crop', price: '1.20 ETH', tab: 'Owned' },
  { id: 4, title: 'Digital Solitude', type: 'Painting', img: 'https://images.unsplash.com/photo-1760278041881-e64e501d009c?w=600&h=600&fit=crop', price: '0.80 ETH', tab: 'Owned' },
  { id: 10, title: 'Visions of Tomorrow', type: 'Generative', img: 'https://images.unsplash.com/photo-1642345843526-6279c8880a49?w=600&h=600&fit=crop', price: '0.95 ETH', tab: 'Owned' },
  { id: 11, title: 'Glitch Horizon', type: 'Digital Art', img: 'https://images.unsplash.com/photo-1618423644162-f28084c0a32a?w=600&h=600&fit=crop', price: '0.55 ETH', tab: 'Owned' },
  { id: 12, title: 'Dreamscape Paradox', type: 'Surrealism', img: 'https://images.unsplash.com/photo-1761438180295-9ea187978263?w=600&h=600&fit=crop', price: '2.40 ETH', tab: 'Owned' },
  { id: 5, title: 'Neural Patterns', type: 'AI art', img: 'https://images.unsplash.com/photo-1735448213868-f3799176860f?w=600&h=600&fit=crop', price: '0.35 ETH', tab: 'On auction' },
  { id: 6, title: 'Ether Drift', type: 'Animation', img: 'https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=600&h=600&fit=crop', price: '0.60 ETH', tab: 'On auction' },
  { id: 13, title: 'Stellar Drift', type: 'Motion', img: 'https://images.unsplash.com/photo-1672224745027-9dfba9cea8ff?w=600&h=600&fit=crop', price: '1.50 ETH', tab: 'On auction' },
  { id: 14, title: 'Prism Core', type: 'Generative', img: 'https://images.unsplash.com/photo-1767482712650-8e52fbf8ca0d?w=600&h=600&fit=crop', price: '0.85 ETH', tab: 'On auction' },
  { id: 15, title: 'Liquid Silicon', type: '3D Render', img: 'https://images.unsplash.com/photo-1759392658577-4324fb89b991?w=600&h=600&fit=crop', price: '0.90 ETH', tab: 'On auction' },
]

const tabs = ['Created', 'Owned', 'On auction', 'Activity']

export function Profile() {
  const [activeTab, setActiveTab] = useState('Created')
  const filteredArtworks = artworks.filter((art) => art.tab === activeTab)

  return (
    <div className="pb-20">
      {/* Profile Header */}
      <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-sm mb-12">
        <div className="h-48 bg-gradient-to-r from-[rgba(0,104,255,0.2)] to-[rgba(48,50,54,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
          <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-[rgba(0,104,255,0.2)] rounded-full blur-[100px] animate-pulse" />
        </div>

        <div className="px-8 pb-8 flex flex-col md:flex-row gap-8 items-end -mt-12 relative z-10">
          <div className="relative flex-shrink-0">
            <div className="w-32 h-32 rounded-3xl border-4 border-card bg-primary text-primary-foreground text-4xl font-semibold flex items-center justify-center shadow-lg">
              JD
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-accent border-4 border-card flex items-center justify-center text-accent-foreground shadow-lg">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-6 w-full">
            <div className="space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-semibold tracking-tight">John Doe Art</h1>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-light text-accent text-xs font-semibold border border-[rgba(0,104,255,0.2)]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Guardart verified
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-semibold">
                <button
                  onClick={() => navigator.clipboard.writeText('0x71C...4f8E')}
                  className="flex items-center gap-2 hover:text-foreground transition-colors group"
                >
                  <span className="font-mono">0x71C...4f8E</span>
                  <Copy className="w-3.5 h-3.5 group-active:scale-90 transition-transform" />
                </button>
                <div className="w-1 h-1 rounded-full bg-border" />
                <span className="flex items-center gap-1.5">
                  <Layers className="w-4 h-4" /> 48 Creations
                </span>
                <div className="w-1 h-1 rounded-full bg-border" />
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Joined Oct 2023
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2.5 rounded-card border border-border bg-card hover:bg-secondary transition-all">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-card border border-border bg-card hover:bg-secondary transition-all">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="px-6 py-2.5 rounded-card bg-primary text-primary-foreground font-semibold text-sm shadow-sm hover:opacity-90 transition-opacity">
                Follow
              </button>
            </div>
          </div>
        </div>

        <div className="px-8 pb-8 pt-4 border-t border-border flex flex-wrap gap-12">
          <div>
            <p className="text-2xs font-semibold text-muted-foreground mb-1">Total sales</p>
            <p className="text-lg font-semibold">42.5 ETH</p>
          </div>
          <div>
            <p className="text-2xs font-semibold text-muted-foreground mb-1">Floor price</p>
            <p className="text-lg font-semibold">0.85 ETH</p>
          </div>
          <div>
            <p className="text-2xs font-semibold text-muted-foreground mb-1">Followers</p>
            <p className="text-lg font-semibold">12.4k</p>
          </div>
          <div>
            <p className="text-2xs font-semibold text-muted-foreground mb-1">Primary chain</p>
            <div className="flex items-center gap-2 font-semibold text-accent text-sm">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Polygon L2
            </div>
          </div>
        </div>
      </div>

      {/* Tabs + Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-1 p-1 rounded-card bg-secondary border border-border">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-card border border-border text-sm font-semibold hover:bg-secondary transition-all">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <div className="flex items-center gap-1 p-1 rounded-card border border-border">
            <button className="p-1.5 rounded-lg bg-secondary">
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg text-muted-foreground hover:bg-secondary">
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'Activity' ? (
        <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl border border-border border-dashed">
          <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No activity yet</h3>
          <p className="text-sm text-muted-foreground max-w-xs text-center font-semibold">
            This account has no public transactions or social activity at this time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((art) => (
            <div
              key={art.id}
              className="group rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-card hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={art.img}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-accent text-2xs font-semibold tracking-tight shadow-lg">
                    <ShieldCheck className="w-3 h-3" />
                    Verified
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-3 rounded-full bg-white text-primary hover:bg-accent hover:text-white transition-all translate-y-4 group-hover:translate-y-0 duration-300">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full bg-white text-primary hover:bg-accent hover:text-white transition-all translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xs font-semibold text-muted-foreground">{art.type}</span>
                  <div className="flex items-center gap-1 text-2xs font-semibold tracking-tight text-accent bg-accent-light px-2 py-0.5 rounded border border-[rgba(0,104,255,0.2)]">
                    <Zap className="w-2.5 h-2.5" />
                    Minted
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-4 tracking-tight group-hover:text-accent transition-colors">
                  {art.title}
                </h3>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-2xs font-semibold text-muted-foreground">Highest bid</p>
                    <p className="text-sm font-semibold">{art.price}</p>
                  </div>
                  <button className="px-5 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs hover:bg-accent transition-colors">
                    Bid now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab !== 'Activity' && (
        <div className="mt-20 text-center">
          <button className="px-12 py-4 rounded-full border border-border font-bold hover:bg-secondary transition-all flex items-center gap-2 mx-auto group text-sm">
            Load More Masterpieces
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  )
}
