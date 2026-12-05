import { useEffect, useRef, useState } from 'react'
import type { Card, ColumnId, Priority } from '../types'

interface Props {
  card: Card | null
  defaultColumnId: ColumnId
  onSave: (card: Card) => void
  onDelete: (id: string) => void
  onClose: () => void
}

function randomId() {
  return crypto.randomUUID()
}

export default function CardModal({ card, defaultColumnId, onSave, onDelete, onClose }: Props) {
  const [title, setTitle] = useState(card?.title ?? '')
  const [assignee, setAssignee] = useState(card?.assignee ?? '')
  const [priority, setPriority] = useState<Priority>(card?.priority ?? 'Medium')
  const [dueDate, setDueDate] = useState(card?.dueDate ?? '')
  const [description, setDescription] = useState(card?.description ?? '')
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === backdropRef.current) onClose()
  }

  const VALID_PRIORITIES: Priority[] = ['High', 'Medium', 'Low']

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedAssignee = assignee.trim()
    const trimmedDescription = description.trim()
    if (
      !trimmedTitle || trimmedTitle.length > 255 ||
      !trimmedAssignee || trimmedAssignee.length > 100 ||
      trimmedDescription.length > 2000 ||
      !VALID_PRIORITIES.includes(priority)
    ) return
    onSave({
      id: card?.id ?? randomId(),
      columnId: card?.columnId ?? defaultColumnId,
      title: trimmedTitle,
      assignee: trimmedAssignee,
      priority,
      dueDate,
      description: trimmedDescription,
      position: card?.position ?? 0,
    })
  }

  return (
    <div className="modal-backdrop" ref={backdropRef} onClick={handleBackdropClick}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{card ? 'Edit Card' : 'New Card'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Name
            <input
              autoFocus
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter card name..."
              maxLength={255}
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add a description..."
              maxLength={2000}
            />
          </label>

          <div className="modal-row">
            <label>
              Priority
              <select value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>
            <label>
              Due Date
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </label>
          </div>

          <label>
            Assignee
            <input
              value={assignee}
              onChange={e => setAssignee(e.target.value)}
              placeholder="Name"
              maxLength={100}
              required
            />
          </label>

          <hr className="modal-divider" />

          <div className="modal-actions">
            {card && !confirmingDelete && (
              <button
                type="button"
                className="btn-danger-text"
                onClick={() => setConfirmingDelete(true)}
              >
                Delete card
              </button>
            )}
            {card && confirmingDelete && (
              <div className="delete-confirm">
                <span>Delete this card?</span>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => onDelete(card.id)}
                >
                  Yes, delete
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setConfirmingDelete(false)}
                >
                  Cancel
                </button>
              </div>
            )}
            <div className="modal-actions-right">
              <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-primary">Save</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
