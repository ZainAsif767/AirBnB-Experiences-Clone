import { experiences } from './content.ts'

export const filters = ['All', 'Online', 'In person', 'Saved'] as const
export type Filter = typeof filters[number]
export const storageKey = 'fieldtrip.saved.v1'

export function select(filter: Filter, saved: number[]) {
  return experiences.filter(item => {
    switch (filter) {
      case 'All': return true
      case 'Saved': return saved.includes(item.id)
      case 'Online': return item.location === 'Online'
      case 'In person': return item.location !== 'Online'
    }
  })
}

export function toggle(saved: number[], id: number) {
  return saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id]
}

export function parseSaved(raw: string | null): number[] {
  if (!raw) return []
  try {
    const ids: unknown = JSON.parse(raw)
    return Array.isArray(ids)
      ? experiences.filter(item => ids.includes(item.id)).map(item => item.id)
      : []
  } catch {
    return []
  }
}
