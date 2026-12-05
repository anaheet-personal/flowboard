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
  const [fieldErrors, setFieldErrors] = useState<{ title?: string; assignee?: string }>({})
  const backdropRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Focus trap
  useEffect(() => {
    const modal = modalRef.current
    if (!modal) return
    const selector = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Tab') return
      const focusable = Array.from(modal.querySelectorAll<HTMLElement>(selector))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === backdropRef.current) onClose()
  }

  const VALID_PRIORITIES: Priority[] = ['High', 'Medium', 'Low']

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedAssignee = assignee.trim()
    const trimmedDescription = description.trim()
    const newErrors: typeof fieldErrors = {}

    if (!trimmedTitle) newErrors.title = 'Name is required'
    else if (trimmedTitle.length > 255) newErrors.title = 'Name must be 255 characters or fewer'

    if (!trimmedAssignee) newErrors.assignee = 'Assignee is required'
    else if (trimmedAssignee.length > 100) newErrors.assignee = 'Assignee must be 100 characters or fewer'

    if (Object.keys(newErrors).length > 0 || trimmedDescription.length > 2000 || !VALID_PRIORITIES.includes(priority)) {
      setFieldErrors(newErrors)
      return
    }

    setFieldErrors({})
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
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
        ref={modalRef}
      >
        <div className="modal-header">
          <h2 id="modal-heading">{card ? 'Edit Card' : 'New Card'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close dialog">×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <label htmlFor="card-title">
            Name
            <input
              id="card-title"
              autoFocus
              value={title}
              onChange={e => { setTitle(e.target.value); setFieldErrors(prev => ({ ...prev, title: undefined })) }}
              placeholder="Enter card name..."
              maxLength={255}
              required
              aria-required="true"
              aria-invalid={!!fieldErrors.title}
              aria-describedby={fieldErrors.title ? 'card-title-error' : undefined}
            />
            {fieldErrors.title && (
              <span id="card-title-error" className="field-error" role="alert">{fieldErrors.title}</span>
            )}
          </label>

          <label htmlFor="card-description">
            Description
            <textarea
              id="card-description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add a description..."
              maxLength={2000}
            />
          </label>

          <div className="modal-row">
            <label htmlFor="card-priority">
              Priority
              <select id="card-priority" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>
            <label htmlFor="card-due-date">
              Due Date
              <input
                id="card-due-date"
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </label>
          </div>

          <label htmlFor="card-assignee">
            Assignee
            <input
              id="card-assignee"
              value={assignee}
              onChange={e => { setAssignee(e.target.value); setFieldErrors(prev => ({ ...prev, assignee: undefined })) }}
              placeholder="Name"
              maxLength={100}
              required
              aria-required="true"
              aria-invalid={!!fieldErrors.assignee}
              aria-describedby={fieldErrors.assignee ? 'card-assignee-error' : undefined}
            />
            {fieldErrors.assignee && (
              <span id="card-assignee-error" className="field-error" role="alert">{fieldErrors.assignee}</span>
            )}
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
