import { supabase } from './supabase'
import type { Card, ColumnId, Priority } from '../types'

interface DbCard {
  id: string
  title: string
  assignee: string
  priority: Priority
  due_date: string | null
  column_id: ColumnId
  position: number
  description: string | null
}

function toCard(row: DbCard): Card {
  return {
    id: row.id,
    title: row.title,
    assignee: row.assignee,
    priority: row.priority,
    dueDate: row.due_date ?? '',
    columnId: row.column_id,
    position: row.position,
    description: row.description ?? '',
  }
}

export async function fetchCards(): Promise<Card[]> {
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .order('column_id')
    .order('position')
  if (error) throw error
  return (data as DbCard[]).map(toCard)
}

export async function createCard(card: Omit<Card, 'id' | 'position'>, position: number, userId: string): Promise<Card> {
  const { data, error } = await supabase
    .from('cards')
    .insert({
      title: card.title,
      assignee: card.assignee,
      priority: card.priority,
      due_date: card.dueDate || null,
      column_id: card.columnId,
      position,
      description: card.description || null,
      user_id: userId,
    })
    .select()
    .single()
  if (error) throw error
  return toCard(data as DbCard)
}

export async function updateCard(card: Card): Promise<void> {
  const { error } = await supabase
    .from('cards')
    .update({
      title: card.title,
      assignee: card.assignee,
      priority: card.priority,
      due_date: card.dueDate || null,
      column_id: card.columnId,
      position: card.position,
      description: card.description || null,
    })
    .eq('id', card.id)
  if (error) throw error
}

export async function deleteCard(id: string): Promise<void> {
  const { error } = await supabase.from('cards').delete().eq('id', id)
  if (error) throw error
}

export async function moveCard(id: string, columnId: ColumnId, position: number): Promise<void> {
  const { error } = await supabase
    .from('cards')
    .update({ column_id: columnId, position })
    .eq('id', id)
  if (error) throw error
}
