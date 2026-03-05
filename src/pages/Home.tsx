import {
  ShieldCheck,
  Cpu,
  Zap,
  Layers,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'

interface HomeProps {
  onEnterApp: () => void
}

const features = [
  {
    icon: ShieldCheck,
    title: 'AI copyright shield',
    desc: 'Every upload is instantly fingerprinted and cross-checked against billions of assets to prevent plagiarism.',
  },
  {
    icon: Zap,
    title: 'Lazy minting',
    desc: "Don't pay gas fees upfront. Mint only when someone buys. Scale your portfolio without financial barriers.",
  },
  {
    icon: Layers,
    title: 'Global interoperability',
    desc: 'Built on Layer 2 scaling solutions. Low cost, high speed, and compatible with all major marketplaces.',
  },
]

const chainItems = [
  { name: 'Cyberpunk Dreams', status: 'Verified', chain: 'Ethereum', color: 'text-green' },
  { name: 'Neon Horizon', status: 'Protected', chain: 'Polygon', color: 'text-accent' },
  { name: 'Ethereal Echoes', status: 'Syncing', chain: 'Solana', color: 'text-warning' },
]

export function Home({ onEnterApp }: HomeProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 h-16 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-accent-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">GuardArt</span>
          <span className="text-2xs text-muted-foreground font-semibold ml-1 hidden sm:inline">Protocol v1.0.5</span>
        </div>
        <button
          onClick={onEnterApp}
          className="px-5 py-2 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Connect Wallet
        </button>
      </header>

      {/* Hero */}
      <section className="pt-24 pb-12 px-6 relative">
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-[rgba(0,104,255,0.08)] rounded-full blur-[120px] animate-pulse" />
          <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-[rgba(48,50,54,0.04)] rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center animate-[fadeUp_0.8s_ease-out_both]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-border text-2xs font-semibold text-accent mb-10">
            <Zap className="w-3 h-3" />
            <span>AI-powered copyright shield</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-10 leading-[1.05]">
            The new era of{' '}
            <span className="text-accent tracking-normal">Art sovereignty</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            Protect your digital identity and monetize your creations with decentralized copyright
            proof. One-click minting, AI fingerprinting, and global asset management.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onEnterApp}
              className="w-full sm:w-auto px-10 py-5 rounded-full bg-accent text-accent-foreground text-lg font-semibold flex items-center justify-center gap-2 group hover:gap-3 transition-all shadow-xl shadow-[rgba(0,104,255,0.2)]"
            >
              Start minting
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onEnterApp}
              className="w-full sm:w-auto px-10 py-5 rounded-full border border-border text-lg font-semibold hover:bg-secondary transition-colors"
            >
              Enter app
            </button>
          </div>
        </div>
      </section>

      {/* Browser Preview */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-border shadow-2xl bg-card animate-[fadeUp_1s_0.4s_ease-out_both]">
          <div className="h-10 border-b border-border bg-[rgba(245,246,247,0.5)] flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[rgba(239,68,68,0.3)]" />
              <div className="w-3 h-3 rounded-full bg-[rgba(255,148,71,0.3)]" />
              <div className="w-3 h-3 rounded-full bg-[rgba(43,194,135,0.3)]" />
            </div>
            <div className="mx-auto text-2xs text-muted-foreground font-semibold tracking-wide">
              Guardart.network/protocol-v1.0.5
            </div>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 bg-background rounded-2xl p-6 md:p-8 border border-border min-w-0">
              <div className="flex items-center justify-between mb-6 md:mb-8 gap-3">
                <h3 className="text-xl md:text-2xl font-semibold truncate">Featured creation</h3>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(43,194,135,0.1)] text-green text-2xs font-semibold border border-[rgba(43,194,135,0.2)] shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  L2 verified
                </div>
              </div>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden relative group border-4 border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1692607520478-8f4645adca1a?w=900&h=500&fit=crop"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="AI Art Preview"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="md:col-span-4 space-y-4 min-w-0">
              <div className="bg-background rounded-2xl p-6 border border-border flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-[rgba(0,104,255,0.1)] flex items-center justify-center mb-4">
                  <Cpu className="w-7 h-7 text-accent" />
                </div>
                <h4 className="font-semibold text-[20px] mb-1">Fingerprint scanner</h4>
                <p className="text-2xs text-muted-foreground font-semibold">Neural extraction active</p>
                <div className="w-full h-1.5 bg-secondary rounded-full mt-4 overflow-hidden">
                  <div className="h-full bg-accent animate-[scanBar_2s_ease-in-out_infinite_alternate]" style={{ width: '88%' }} />
                </div>
              </div>
              <div className="bg-background rounded-2xl p-6 border border-border">
                <h4 className="font-semibold text-[20px] mb-4">Chain provenance</h4>
                <div className="space-y-3">
                  {chainItems.map((project, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(245,246,247,0.3)] border border-[rgba(228,229,231,0.5)]"
                    >
                      <div className="w-10 h-10 rounded bg-accent-light flex items-center justify-center shrink-0">
                        <Layers className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold truncate">{project.name}</div>
                        <div className="text-2xs text-muted-foreground">{project.chain} Mainnet</div>
                      </div>
                      <div
                        className={`text-2xs font-semibold px-2 py-1 rounded-full bg-[rgba(255,255,255,0.5)] border border-[rgba(228,229,231,0.3)] shrink-0 ${project.color}`}
                      >
                        {project.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[rgba(245,246,247,0.3)] border-y border-border px-6 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group">
              <div className="w-12 h-12 rounded-xl bg-accent-light border border-[rgba(0,104,255,0.2)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed font-medium text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-semibold tracking-tight">GuardArt</span>
            </div>
            <p className="text-xs text-muted-foreground max-w-xs font-semibold">
              Empowering artists with the tools of the future. Decentralized, AI-driven,
              artist-first.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="space-y-4">
              <h5 className="font-semibold text-2xs text-muted-foreground tracking-tight">
                Platform
              </h5>
              <ul className="space-y-2 text-xs font-semibold">
                <li>
                  <button onClick={onEnterApp} className="hover:text-accent transition-colors">
                    Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={onEnterApp} className="hover:text-accent transition-colors">
                    Mint portal
                  </button>
                </li>
                <li>
                  <button onClick={onEnterApp} className="hover:text-accent transition-colors">
                    Portfolio
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-semibold text-2xs text-muted-foreground tracking-tight">Legal</h5>
              <ul className="space-y-2 text-xs font-semibold">
                <li className="flex items-center gap-2 hover:text-accent cursor-pointer transition-colors">
                  Whitepaper <ExternalLink className="w-3 h-3" />
                </li>
                <li className="flex items-center gap-2 hover:text-accent cursor-pointer transition-colors">
                  Protocol <ExternalLink className="w-3 h-3" />
                </li>
                <li className="flex items-center gap-2 hover:text-accent cursor-pointer transition-colors">
                  License <ExternalLink className="w-3 h-3" />
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-2xs text-muted-foreground font-semibold">
          <p>&copy; 2026 GuardArt Protocol. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-foreground cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Cookies</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
