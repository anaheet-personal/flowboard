import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Card as CardType, ColumnId } from '../types'
import CardComponent from './Card'

interface Props {
  id: ColumnId
  label: string
  cards: CardType[]
  lastAddedId: string | null
  onAddCard: () => void
  onCardClick: (card: CardType) => void
  onDeleteCard: (id: string) => void
}

export default function Column({ id, label, cards, lastAddedId, onAddCard, onCardClick, onDeleteCard }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      className={`column${isOver ? ' column--over' : ''}`}
      role="region"
      aria-label={`${label} column`}
    >
      <div className="column-header">
        <span className="column-label">{label}</span>
        {cards.length > 0 && (
          <span
            className="column-count"
            aria-label={`${cards.length} ${cards.length === 1 ? 'card' : 'cards'}`}
          >
            {cards.length}
          </span>
        )}
      </div>

      <div ref={setNodeRef} className="column-cards" role="list">
        {cards.length === 0 ? (
          <div className="column-empty" role="listitem">
            <img src="/icons/empty.svg" alt="" />
            <p>Drop a card here or add one below</p>
          </div>
        ) : (
          <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {cards.map(card => (
              <CardComponent
                key={card.id}
                card={card}
                isNew={lastAddedId === card.id}
                onClick={() => onCardClick(card)}
                onDelete={onDeleteCard}
              />
            ))}
          </SortableContext>
        )}
      </div>

      <button
        className="add-card-btn"
        onClick={onAddCard}
        aria-label={`Add card to ${label}`}
      >
        <img src="/icons/add.svg" alt="" />
        Add card
      </button>
    </div>
  )
}
