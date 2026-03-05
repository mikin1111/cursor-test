import { useState, useRef, useEffect, useCallback } from 'react'
import { Menu, Search, Bell, X, ShieldCheck, Diamond, Zap } from 'lucide-react'
import { Sidebar, type PageId } from './Sidebar'

interface Notification {
  id: string
  icon: 'verified' | 'bid' | 'alert'
  title: string
  message: string
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  {
    id: '1',
    icon: 'verified',
    title: 'Asset verified',
    message: 'Your creation "Prism Flux" has been successfully verified on...',
    time: '2m ago',
    read: false,
  },
  {
    id: '2',
    icon: 'bid',
    title: 'New bid received',
    message: 'You received a bid of 1.25 ETH for "Cyber Bloom".',
    time: '1h ago',
    read: false,
  },
  {
    id: '3',
    icon: 'alert',
    title: 'Security alert',
    message: 'A new login was detected from a Chrome browser on macOS.',
    time: '5h ago',
    read: true,
  },
]

const iconMap = {
  verified: { Icon: ShieldCheck, bg: 'bg-[rgba(43,194,135,0.12)]', color: 'text-green' },
  bid: { Icon: Diamond, bg: 'bg-[rgba(0,104,255,0.12)]', color: 'text-accent' },
  alert: { Icon: Zap, bg: 'bg-[rgba(239,68,68,0.12)]', color: 'text-[#ef4444]' },
}

const pageTitles: Record<PageId, { title: string; subtitle?: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Welcome back, John' },
  mint: { title: 'Mint portal' },
  copyright: { title: 'Copyright center' },
  profile: { title: 'My portfolio' },
}

interface DashboardLayoutProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
  onLogout?: () => void
  children: React.ReactNode
}

export function DashboardLayout({ activePage, onNavigate, onLogout, children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)
  const hasSearchedRef = useRef(false)
  const page = pageTitles[activePage]

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
      hasSearchedRef.current = true
    }
  }, [searchOpen])

  useEffect(() => {
    if (!notifOpen) return
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [notifOpen])

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div
        className={`hidden md:block shrink-0 transition-[width] duration-300 ease-in-out ${
          sidebarOpen ? 'w-[280px]' : 'w-0'
        }`}
      />
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <nav className="flex items-center px-6 bg-background border-b border-border w-full sticky top-0 z-30 h-14">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-secondary rounded-lg transition-colors shrink-0"
            >
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-baseline gap-3 min-w-0">
              <h1 className="text-xl font-semibold truncate leading-normal">{page.title}</h1>
              {page.subtitle && (
                <span className="text-c1-regular truncate opacity-60 leading-none hidden sm:block">
                  {page.subtitle}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex items-center">
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  searchOpen
                    ? 'w-[320px] sm:w-[400px] opacity-100'
                    : 'w-0 opacity-0'
                }`}
              >
                <div className="flex items-center h-9 rounded-full border border-border bg-[rgba(245,246,247,0.5)] px-3 gap-2 w-[320px] sm:w-[400px]">
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search assets..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground min-w-0"
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setSearchOpen(false)
                    }}
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="p-0.5 hover:bg-secondary rounded-full transition-colors shrink-0"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
              {!searchOpen && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className={`p-1 hover:bg-secondary rounded-lg transition-colors ${
                    hasSearchedRef.current ? 'animate-[searchIconIn_200ms_200ms_ease-out_both]' : ''
                  }`}
                >
                  <Search className="w-5 h-5 text-foreground" />
                </button>
              )}
            </div>
            <div ref={notifRef} className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-1 hover:bg-secondary rounded-lg transition-colors relative"
              >
                <Bell className="w-5 h-5 text-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full border-2 border-background" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[380px] bg-card rounded-2xl border border-border shadow-lg overflow-hidden animate-[searchIconIn_200ms_ease-out_both] z-50">
                  <div className="flex items-center justify-between px-5 py-4">
                    <h3 className="text-base font-semibold">Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-sm font-semibold text-accent hover:underline"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 px-5">
                      <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-3">
                        <Bell className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">No notifications yet</p>
                    </div>
                  ) : (
                    <div className="max-h-[400px] overflow-y-auto">
                      {notifications.map((notif) => {
                        const { Icon, bg, color } = iconMap[notif.icon]
                        return (
                          <div
                            key={notif.id}
                            className="flex gap-3.5 px-5 py-4 border-t border-border hover:bg-[rgba(245,246,247,0.5)] transition-colors cursor-pointer"
                          >
                            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                              <Icon className={`w-5 h-5 ${color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-sm font-semibold truncate">{notif.title}</span>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="text-2xs text-muted-foreground">{notif.time}</span>
                                  {!notif.read && (
                                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                                  )}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground leading-relaxed">{notif.message}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="border-t border-border px-5 py-3.5">
                    <button className="w-full text-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        <div className="flex-1 overflow-auto scroll-smooth">
          <div className="px-6 py-8">{children}</div>
        </div>
      </main>
    </div>
  )
}
