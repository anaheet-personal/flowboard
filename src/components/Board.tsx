import { useState, useCallback, useEffect } from 'react'
import type { Session } from '@supabase/supabase-js'
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import type { Card, ColumnId } from '../types'
import { COLUMNS } from '../types'
import { fetchCards, createCard, updateCard, deleteCard, moveCard } from '../lib/cards'
import { supabase } from '../lib/supabase'
import Column from './Column'
import CardModal from './CardModal'

interface ModalState {
  open: boolean
  card: Card | null
  defaultColumnId: ColumnId
}

export default function Board({ session }: { session: Session }) {
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastAddedId, setLastAddedId] = useState<string | null>(null)
  const [dndAnnouncement, setDndAnnouncement] = useState('')
  const [modal, setModal] = useState<ModalState>({
    open: false,
    card: null,
    defaultColumnId: 'backlog',
  })

  function showError(msg: string) {
    setError(msg)
    setTimeout(() => setError(null), 5000)
  }

  useEffect(() => {
    fetchCards()
      .then(setCards)
      .catch(() => showError('Failed to load board. Refresh to try again.'))
      .finally(() => setLoading(false))
  }, [])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function openAdd(columnId: ColumnId) {
    setModal({ open: true, card: null, defaultColumnId: columnId })
  }

  function openEdit(card: Card) {
    setModal({ open: true, card, defaultColumnId: card.columnId })
  }

  async function handleSave(card: Card) {
    const exists = cards.some(c => c.id === card.id)
    const snapshot = cards
    try {
      if (exists) {
        setCards(prev => prev.map(c => c.id === card.id ? card : c))
        await updateCard(card)
      } else {
        const colCards = cards.filter(c => c.columnId === card.columnId)
        const created = await createCard(card, colCards.length, session.user.id)
        setCards(prev => [...prev, created])
        setLastAddedId(created.id)
        setTimeout(() => setLastAddedId(null), 1200)
      }
      setModal(m => ({ ...m, open: false }))
    } catch {
      setCards(snapshot)
      showError('Could not save card. Please try again.')
    }
  }

  async function handleDelete(id: string) {
    const snapshot = cards
    try {
      setCards(prev => prev.filter(c => c.id !== id))
      setModal(m => ({ ...m, open: false }))
      await deleteCard(id)
    } catch {
      setCards(snapshot)
      showError('Could not delete card. Please try again.')
    }
  }

  async function handleDeleteFromCard(id: string) {
    const snapshot = cards
    try {
      setCards(prev => prev.filter(c => c.id !== id))
      await deleteCard(id)
    } catch {
      setCards(snapshot)
      showError('Could not delete card. Please try again.')
    }
  }

  const handleClose = useCallback(() => {
    setModal(m => ({ ...m, open: false }))
  }, [])

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event
    if (!over) return
    const activeId = active.id as string
    const overId = over.id as string
    const activeCard = cards.find(c => c.id === activeId)
    if (!activeCard) return

    const overColumnId = COLUMNS.find(col => col.id === overId)?.id
      ?? cards.find(c => c.id === overId)?.columnId

    if (overColumnId && activeCard.columnId !== overColumnId) {
      setCards(prev =>
        prev.map(c => c.id === activeId ? { ...c, columnId: overColumnId as ColumnId } : c)
      )
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return
    const activeId = active.id as string
    const overId = over.id as string

    const activeCard = cards.find(c => c.id === activeId)
    if (!activeCard) return

    const overColumnId = COLUMNS.find(col => col.id === overId)?.id
      ?? cards.find(c => c.id === overId)?.columnId

    if (!overColumnId) return

    if (activeId === overId) {
      await moveCard(activeId, activeCard.columnId, activeCard.position)
      return
    }

    const overCard = cards.find(c => c.id === overId)
    const snapshot = cards

    try {
      if (overCard && activeCard.columnId === overCard.columnId) {
        const colCards = cards.filter(c => c.columnId === activeCard.columnId)
        const others = cards.filter(c => c.columnId !== activeCard.columnId)
        const oldIdx = colCards.findIndex(c => c.id === activeId)
        const newIdx = colCards.findIndex(c => c.id === overId)
        const reordered = arrayMove(colCards, oldIdx, newIdx).map((c, i) => ({ ...c, position: i }))
        setCards([...others, ...reordered])
        await Promise.all(reordered.map(c => moveCard(c.id, c.columnId, c.position)))
      } else {
        const colCards = cards.filter(c => c.columnId === overColumnId as ColumnId)
        const position = colCards.length
        setCards(prev =>
          prev.map(c => c.id === activeId ? { ...c, columnId: overColumnId as ColumnId, position } : c)
        )
        await moveCard(activeId, overColumnId as ColumnId, position)
      }
      const targetLabel = COLUMNS.find(c => c.id === overColumnId)?.label ?? overColumnId
      setDndAnnouncement(`Card moved to ${targetLabel}`)
      setTimeout(() => setDndAnnouncement(''), 1000)
    } catch {
      setCards(snapshot)
      showError('Could not move card. Please try again.')
    }
  }

  const totalCards = cards.length

  if (loading) {
    return (
      <div className="board-wrapper">
        <nav className="navbar-primary">
          <div className="navbar-logo">
            <div className="navbar-logo-icon">
              <img src="/icons/logo.svg" alt="" />
            </div>
            <span className="navbar-logo-text">FlowBoard</span>
          </div>
        </nav>
        <nav className="navbar-secondary">
          <span className="navbar-breadcrumb">Boards</span>
          <span className="navbar-breadcrumb-sep">/</span>
          <span className="navbar-board-name">Flowboard</span>
        </nav>
        <div className="board">
          {COLUMNS.map(col => (
            <div key={col.id} className="column">
              <div className="column-header">
                <span className="column-label">{col.label}</span>
              </div>
              <div className="column-cards">
                <div className="skeleton-card" />
                <div className="skeleton-card skeleton-card--short" />
                <div className="skeleton-card" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="board-wrapper">
      <nav className="navbar-primary">
        <div className="navbar-logo">
          <div className="navbar-logo-icon">
            <img src="/icons/logo.svg" alt="" />
          </div>
          <div className="navbar-nav">
            <span className="navbar-logo-text">FlowBoard</span>
            <span className="navbar-nav-link">Boards</span>
          </div>
        </div>
        <div className="navbar-actions">
          <a href="#/design-system" className="navbar-nav-link" style={{ fontSize: '14px' }}>Design System</a>
          <span
            className="navbar-avatar"
            role="img"
            aria-label={`Signed in as ${session.user.email}`}
          >
            {(session.user.email?.[0] ?? '?').toUpperCase()}
          </span>
          <button className="navbar-signout" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </nav>

      <nav className="navbar-secondary" aria-label="Breadcrumb">
        <span className="navbar-breadcrumb">Boards</span>
        <span className="navbar-breadcrumb-sep" aria-hidden="true">/</span>
        <span className="navbar-board-name" aria-current="page">Flowboard</span>
        <span className="navbar-board-meta">{totalCards} {totalCards === 1 ? 'card' : 'cards'}</span>
      </nav>

      {error && (
        <div className="error-banner" role="alert" aria-live="assertive">
          <span>{error}</span>
          <button onClick={() => setError(null)} aria-label="Dismiss error">×</button>
        </div>
      )}

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {dndAnnouncement}
      </div>

      <main id="main-content">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="board">
          {COLUMNS.map(col => (
            <Column
              key={col.id}
              id={col.id}
              label={col.label}
              cards={cards.filter(c => c.columnId === col.id).sort((a, b) => a.position - b.position)}
              lastAddedId={lastAddedId}
              onAddCard={() => openAdd(col.id)}
              onCardClick={openEdit}
              onDeleteCard={handleDeleteFromCard}
            />
          ))}
        </div>
      </DndContext>
      </main>

      {modal.open && (
        <CardModal
          card={modal.card}
          defaultColumnId={modal.defaultColumnId}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={handleClose}
        />
      )}
    </div>
  )
}
