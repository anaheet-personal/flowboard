import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Card as CardType, ColumnId } from '../types'
import CardComponent from './Card'

interface Props {
  id: ColumnId
  label: string
  cards: CardType[]
  onAddCard: () => void
  onCardClick: (card: CardType) => void
  onDeleteCard: (id: string) => void
}

export default function Column({ id, label, cards, onAddCard, onCardClick, onDeleteCard }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div className={`column${isOver ? ' column--over' : ''}`}>
      <div className="column-header">
        <span className="column-label">{label}</span>
        <span className="column-count">{cards.length}</span>
      </div>

      <div ref={setNodeRef} className="column-cards">
        {cards.length === 0 ? (
          <div className="column-empty">
            <img src="/icons/empty.svg" alt="" />
            <p>Drop a card here or add one below</p>
          </div>
        ) : (
          <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {cards.map(card => (
              <CardComponent
                key={card.id}
                card={card}
                onClick={() => onCardClick(card)}
                onDelete={onDeleteCard}
              />
            ))}
          </SortableContext>
        )}
      </div>

      <button className="add-card-btn" onClick={onAddCard}>
        <img src="/icons/add.svg" alt="" />
        Add card
      </button>
    </div>
  )
}
