import type { Json } from '../types/database'

export const dateColors = { memory: '#d97706', reflection: '#a855f7', achievement: '#16a34a', target: '#e11d48' }
export type CalendarColors = { types: typeof dateColors; chapters: Record<string, string> }
const chapterPalette = ['#2563eb', '#0d9488', '#db2777', '#7c3aed', '#ca8a04', '#0891b2', '#ea580c', '#4f46e5']
export const isColor = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
export function readCalendarColors(preferences: Json): CalendarColors {
  const result: CalendarColors = { types: { ...dateColors }, chapters: {} }
  if (!preferences || typeof preferences !== 'object' || Array.isArray(preferences)) return result
  const saved = preferences.calendarColors
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return result
  if (saved.types && typeof saved.types === 'object' && !Array.isArray(saved.types)) {
    for (const key of Object.keys(dateColors) as (keyof typeof dateColors)[]) {
      if (isColor(saved.types[key])) result.types[key] = saved.types[key]
    }
  }
  if (saved.chapters && typeof saved.chapters === 'object' && !Array.isArray(saved.chapters)) {
    for (const [id, color] of Object.entries(saved.chapters)) if (isColor(color)) result.chapters[id] = color
  }
  return result
}
export function chapterColor(id: string, colors: CalendarColors): string {
  let hash = 0
  for (const character of id) hash = (hash * 31 + character.charCodeAt(0)) >>> 0
  return colors.chapters[id] ?? chapterPalette[hash % chapterPalette.length]
}
