import { useState, useEffect } from 'react'
import Board from './components/Board'
import DesignSystem from './components/DesignSystem'
import './App.css'

function getRoute() {
  return window.location.hash === '#/design-system' ? 'design-system' : 'board'
}

function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handler = () => setRoute(getRoute())
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  return route === 'design-system' ? <DesignSystem /> : <Board />
}

export default App
