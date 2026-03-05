import { useState, useCallback, useRef, useEffect } from 'react'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Dashboard } from './pages/Dashboard'
import { Mint } from './pages/Mint'
import { CopyrightCenter } from './pages/CopyrightCenter'
import { Profile } from './pages/Profile'
import { Home } from './pages/Home'
import type { PageId } from './components/layout/Sidebar'

type View = 'home' | 'app'
type Phase = 'idle' | 'exit' | 'enter'

export default function App() {
  const [view, setView] = useState<View>('app')
  const [activePage, setActivePage] = useState<PageId>('dashboard')
  const [phase, setPhase] = useState<Phase>('idle')
  const pendingRef = useRef<{ view: View; page?: PageId } | null>(null)

  const transitionTo = useCallback((target: View, page?: PageId) => {
    if (phase !== 'idle') return
    pendingRef.current = { view: target, page }
    setPhase('exit')
  }, [phase])

  useEffect(() => {
    if (phase === 'exit') {
      const timer = setTimeout(() => {
        const pending = pendingRef.current
        if (pending) {
          setView(pending.view)
          if (pending.page) setActivePage(pending.page)
          pendingRef.current = null
        }
        setPhase('enter')
      }, 350)
      return () => clearTimeout(timer)
    }
    if (phase === 'enter') {
      const timer = setTimeout(() => setPhase('idle'), 450)
      return () => clearTimeout(timer)
    }
  }, [phase])

  const animClass = phase === 'exit' ? 'page-exit' : phase === 'enter' ? 'page-enter' : ''

  return (
    <div className={animClass} style={{ minHeight: '100vh' }}>
      {view === 'home' ? (
        <Home onEnterApp={() => transitionTo('app', 'dashboard')} />
      ) : (
        <DashboardLayout
          activePage={activePage}
          onNavigate={setActivePage}
          onLogout={() => transitionTo('home')}
        >
          {activePage === 'dashboard' && <Dashboard />}
          {activePage === 'mint' && <Mint />}
          {activePage === 'copyright' && <CopyrightCenter />}
          {activePage === 'profile' && <Profile />}
        </DashboardLayout>
      )}
    </div>
  )
}
