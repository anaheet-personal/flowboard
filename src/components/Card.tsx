import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Card as CardType } from '../types'

interface Props {
  card: CardType
  onClick: () => void
  onDelete: (id: string) => void
}

export default function Card({ card, onClick, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false)
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { type: 'card', card },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  function handleDeleteClick(e: React.MouseEvent) {
    e.stopPropagation()
    setConfirming(true)
  }

  function handleConfirm(e: React.MouseEvent) {
    e.stopPropagation()
    onDelete(card.id)
  }

  function handleCancelDelete(e: React.MouseEvent) {
    e.stopPropagation()
    setConfirming(false)
  }

  const initials = card.assignee
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="card"
      {...attributes}
      {...listeners}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick() }}
    >
      <div className="card-title">{card.title}</div>

      <div className="card-meta">
        <span className={`priority-badge priority-badge--${card.priority.toLowerCase()}`}>
          {card.priority}
        </span>
        <span className="card-assignee">
          <span className="avatar-chip">{initials}</span>
          {card.assignee}
        </span>
      </div>

      {card.dueDate && (
        <div className="card-due">📅 {card.dueDate}</div>
      )}

      {!confirming ? (
        <button
          className="card-delete-btn"
          onClick={handleDeleteClick}
          aria-label="Delete card"
        >
          ×
        </button>
      ) : (
        <div className="card-delete-confirm" onClick={e => e.stopPropagation()}>
          <span>Delete?</span>
          <button className="btn-confirm-yes" onClick={handleConfirm}>Yes</button>
          <button className="btn-confirm-no" onClick={handleCancelDelete}>No</button>
        </div>
      )}
    </div>
  )
}
