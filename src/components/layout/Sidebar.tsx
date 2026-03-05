import {
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  User,
  Wallet,
  Settings,
  LogOut,
  X,
} from 'lucide-react'

export type PageId = 'dashboard' | 'mint' | 'copyright' | 'profile'

const navItems: { icon: typeof LayoutDashboard; label: string; id: PageId }[] = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: PlusCircle, label: 'Mint portal', id: 'mint' },
  { icon: ShieldCheck, label: 'Copyright center', id: 'copyright' },
  { icon: User, label: 'My portfolio', id: 'profile' },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
  activePage: PageId
  onNavigate: (page: PageId) => void
  onLogout?: () => void
}

export function Sidebar({ open, onClose, activePage, onNavigate, onLogout }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-[280px] border-r border-border
          bg-sidebar-bg px-6 py-8 flex flex-col
          transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-secondary md:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-accent-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">GuardArt</span>
        </div>

        <nav className="space-y-1 flex-1">
          {navItems.map((item) => {
            const isActive = item.id === activePage
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  if (window.innerWidth < 768) onClose()
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group
                  ${isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}
                `}
              >
                <item.icon className={`w-5 h-5 ${!isActive ? 'group-hover:scale-110 transition-transform' : ''}`} />
                <span className="text-b2-regular font-medium">{item.label}</span>
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-accent ml-auto" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-border bg-[rgba(245,246,247,0.5)] space-y-3">
            <div className="flex items-center justify-between text-2xs text-muted-foreground font-semibold">
              <span>Network</span>
              <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
            </div>
            <div className="text-sm font-medium">Polygon L2</div>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
              <Wallet className="w-4 h-4" />
              Connect
            </button>
          </div>

          <div className="flex items-center justify-between px-2 text-muted-foreground">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={onLogout}
              className="p-2 hover:bg-secondary rounded-lg transition-colors text-destructive"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
