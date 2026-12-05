import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Card as CardType } from '../types'

function formatDueDate(iso: string): string {
  const due = new Date(iso + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((due.getTime() - today.getTime()) / 86_400_000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  if (diff > 0 && diff <= 6) return `in ${diff} days`
  if (diff < 0 && diff >= -6) return `${Math.abs(diff)} days ago`
  return due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

interface Props {
  card: CardType
  isNew?: boolean
  onClick: () => void
  onDelete: (id: string) => void
}

export default function Card({ card, isNew, onClick, onDelete }: Props) {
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

  const dueDateLabel = card.dueDate ? `, due ${formatDueDate(card.dueDate)}` : ''
  const cardLabel = `${card.title}. Priority: ${card.priority}. Assigned to ${card.assignee}${dueDateLabel}. Press Enter to edit.`

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card${isNew ? ' card--new' : ''}`}
      {...attributes}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={cardLabel}
      onKeyDown={e => { if (e.key === 'Enter') onClick() }}
    >
      <div
        className="card-drag-handle"
        {...listeners}
        onClick={e => e.stopPropagation()}
        aria-label="Drag to reorder"
        tabIndex={0}
        role="button"
      >
        <span aria-hidden="true">⠿</span>
      </div>
      <div className="card-title" aria-hidden="true">{card.title}</div>

      <div className="card-meta" aria-hidden="true">
        <span className={`priority-badge priority-badge--${card.priority.toLowerCase()}`}>
          {card.priority}
        </span>
        <span className="card-assignee">
          <span className="avatar-chip" aria-hidden="true">{initials}</span>
          {card.assignee}
        </span>
      </div>

      {card.dueDate && (() => {
        const due = new Date(card.dueDate + 'T00:00:00')
        const today = new Date(); today.setHours(0, 0, 0, 0)
        const isOverdue = due < today
        return (
          <div className={`card-due${isOverdue ? ' card-due--overdue' : ''}`} aria-hidden="true">
            <span aria-hidden="true">📅</span>{' '}{formatDueDate(card.dueDate)}
          </div>
        )
      })()}

      {!confirming ? (
        <button
          className="card-delete-btn"
          onClick={handleDeleteClick}
          aria-label={`Delete "${card.title}"`}
          tabIndex={-1}
        >
          ×
        </button>
      ) : (
        <div className="card-delete-confirm" onClick={e => e.stopPropagation()}>
          <span id={`delete-confirm-${card.id}`}>Delete?</span>
          <button
            className="btn-confirm-yes"
            onClick={handleConfirm}
            aria-label={`Confirm delete "${card.title}"`}
          >
            Yes
          </button>
          <button
            className="btn-confirm-no"
            onClick={handleCancelDelete}
            aria-label="Cancel delete"
          >
            No
          </button>
        </div>
      )}
    </div>
  )
}
