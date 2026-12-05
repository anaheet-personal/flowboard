import { useState, useEffect } from 'react'
import type { Session } from '@supabase/supabase-js'
import Board from './components/Board'
import DesignSystem from './components/DesignSystem'
import Login from './components/Login'
import { supabase } from './lib/supabase'
import './App.css'

function getRoute() {
  return window.location.hash === '#/design-system' ? 'design-system' : 'board'
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const handler = () => setRoute(getRoute())
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  if (session === undefined) return null

  if (!session) return <Login />

  return route === 'design-system' ? <DesignSystem /> : <Board session={session} />
}

export default App
