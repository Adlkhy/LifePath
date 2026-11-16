import { useEffect, useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ResourceState } from '../components/shared/ResourceState'
import { LifeCalendarCanvas } from '../components/life-calendar/LifeCalendarCanvas'
import { useLocalDay } from '../hooks/use-local-day'
import { useResource } from '../hooks/use-resource'
import { calendarDay, formatWeekRange, lifeWeeks } from '../lib/life-calendar'
import { formatCalendarDate, indexWeekItems } from '../lib/life-calendar-model'
import { profilesRepository } from '../repositories/profiles.repository'
import { chaptersRepository } from '../repositories/chapters.repository'
import { memoriesRepository } from '../repositories/memories.repository'
import { goalsRepository } from '../repositories/goals.repository'
import { useMutation } from '../hooks/use-mutation'
import { Button } from '../components/ui/button'
import { chapterColor, readCalendarColors } from '../lib/calendar-colors'
import type { Chapter, Goal, Memory, Profile } from '../types/database'
import './life-calendar.css'

async function loadCalendarItems() {
  const [chapters, memories, goals] = await Promise.all([chaptersRepository.listAll(), memoriesRepository.listAll(), goalsRepository.listAll()])
  return { chapters, memories, goals }
}

function chapterDates(chapter: Chapter) {
  const start = formatCalendarDate(chapter.start_date!)
  if (chapter.end_date) return `${start} – ${formatCalendarDate(chapter.end_date)}`
  return `${start} – ${chapter.status === 'active' ? 'Today' : 'End date not set'}`
}

function WeekCalendar({ birthday, chapters, memories, goals, profile }: { birthday: string; chapters: Chapter[]; memories: Memory[]; goals: Goal[]; profile: Profile }) {
  const [colors, setColors] = useState(() => readCalendarColors(profile.preferences))
  const [savedColors, setSavedColors] = useState(colors)
  const mutation = useMutation()
  const dirty = JSON.stringify(colors) !== JSON.stringify(savedColors)
  async function saveColors() {
    const snapshot = colors
    if (await mutation.run(async () => {
      const latest = await profilesRepository.get()
      const preferences = latest.preferences && typeof latest.preferences === 'object' && !Array.isArray(latest.preferences) ? latest.preferences : {}
      await profilesRepository.update(profile.id, { preferences: { ...preferences, calendarColors: snapshot } })
    }, 'Calendar colors saved.')) setSavedColors(snapshot)
  }
  const today = calendarDay(useLocalDay())!
  const weeks = useMemo(() => lifeWeeks(birthday), [birthday])
  const items = useMemo(() => indexWeekItems(weeks, chapters, memories, today, goals), [weeks, chapters, memories, today, goals])
  const [selected, setSelected] = useState(() => Math.max(0, Math.min(weeks.length - 1, Math.floor((today - weeks[0]) / 7))))
  const selectedItems = items[selected]
  const range = formatWeekRange(weeks[selected])
  const id = useId()
  const announcement = `${range}. ${selectedItems.chapters.length ? `Chapters: ${selectedItems.chapters.map(chapter => chapter.title).join('; ')}. ` : ''}${selectedItems.memories.length ? `Memories: ${selectedItems.memories.map(memory => memory.title).join('; ')}.` : ''}${!selectedItems.chapters.length && !selectedItems.memories.length && !selectedItems.achievements.length && !selectedItems.targets.length ? 'No dated entries in this week.' : ''}`
  const fullAnnouncement = `${announcement} ${selectedItems.achievements.map(goal => `Achievement: ${goal.title}.`).join(' ')} ${selectedItems.targets.map(goal => `Goal date: ${goal.title}.`).join(' ')}`
  const [announced, setAnnounced] = useState(fullAnnouncement)
  useEffect(() => {
    // Coalesce rapid exploration so a screen reader does not queue every hover.
    const timer = setTimeout(() => setAnnounced(fullAnnouncement), 180)
    return () => clearTimeout(timer)
  }, [fullAnnouncement])

  return <section className="life-calendar space-y-5" aria-labelledby={`${id}-title`}>
    <h1 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">Life Calendar</h1>
    <details className="rounded-lg border bg-card p-4">
      <summary className="cursor-pointer font-medium">Customize colors</summary>
      <p className="mt-3 text-sm text-muted-foreground">Choose a shared color for each date type and a separate color for each life chapter. Weeks with overlapping entries show color stripes.</p>
      <fieldset disabled={mutation.busy} className="mt-4 space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(colors.types) as (keyof typeof colors.types)[]).map(type => <label key={type} className="flex items-center justify-between gap-3 rounded-md border p-3">
            <span>{({ memory: 'Memories', reflection: 'Reflections', achievement: 'Achievements', target: 'Goal dates' })[type]}</span>
            <input type="color" value={colors.types[type]} onChange={event => setColors(current => ({ ...current, types: { ...current.types, [type]: event.target.value } }))} className="h-9 w-12 cursor-pointer rounded border" />
          </label>)}
        </div>
        <div className="space-y-3">
          <h2 className="text-sm font-semibold">Life chapters</h2>
          {!chapters.length && <p className="text-sm text-muted-foreground">Add a life chapter to choose its color here.</p>}
          <div className="grid max-h-72 gap-3 overflow-y-auto sm:grid-cols-2">
            {chapters.map(chapter => <label key={chapter.id} className="flex items-center justify-between gap-3 rounded-md border p-3">
              <span className="min-w-0 break-words">{chapter.title}</span>
              <input type="color" value={chapterColor(chapter.id, colors)} onChange={event => setColors(current => ({ ...current, chapters: { ...current.chapters, [chapter.id]: event.target.value } }))} className="h-9 w-12 shrink-0 cursor-pointer rounded border" />
            </label>)}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Achievements use completion dates. Goal dates use target dates for unfinished goals. Colors preview immediately; save to keep them on your account.</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button disabled={!dirty || mutation.busy} onClick={() => void saveColors()}>{mutation.busy ? 'Saving…' : 'Save colors'}</Button>
          <Button variant="outline" onClick={() => setColors(readCalendarColors(null))}>Reset to defaults</Button>
          {dirty && <span role="status" className="text-sm text-muted-foreground">Unsaved colors</span>}
        </div>
      </fieldset>
      {mutation.error && <p role="alert" className="mt-3 text-sm text-destructive">{mutation.error} Your color choices are still here. Try saving again.</p>}
    </details>
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)] lg:gap-8">
      <LifeCalendarCanvas colors={colors} weeks={weeks} items={items} today={today} selected={selected} onSelect={setSelected} />
      <aside aria-labelledby={`${id}-range`} className="min-w-0 border-t border-border/20 pt-5 lg:mt-14 lg:max-h-[min(65dvh,42rem)] lg:overflow-y-auto lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
        <h2 id={`${id}-range`} className="text-lg font-semibold leading-snug">{range}</h2>
        {selectedItems.chapters.length === 0 && selectedItems.memories.length === 0 && selectedItems.achievements.length === 0 && selectedItems.targets.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No dated entries in this week.</p> : <div className="mt-6 space-y-7">
          {selectedItems.chapters.map(chapter => <article key={chapter.id} style={{ borderColor: chapterColor(chapter.id, colors) }} className="min-w-0 space-y-2 border-l-2 pl-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider">Life chapter</p>
            <Link to={`/app/chapters/${chapter.id}`} className="inline-flex max-w-full items-start gap-2 font-medium underline-offset-4 hover:underline"><span className="break-words">{chapter.title}</span><ArrowUpRight aria-hidden="true" className="mt-1 size-3.5 shrink-0" /></Link>
            {chapter.description && <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{chapter.description}</p>}
            <p className="text-xs leading-relaxed text-muted-foreground">{chapterDates(chapter)}</p>
          </article>)}
          {selectedItems.memories.map(memory => <article key={memory.id} style={{ borderColor: colors.types[memory.kind] }} className="min-w-0 space-y-2 border-l-2 pl-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider">{memory.kind === 'reflection' ? 'Reflection' : 'Memory'}</p>
            <Link to={`/app/memories/${memory.id}`} className="inline-flex max-w-full items-start gap-2 font-medium underline-offset-4 hover:underline"><span className="break-words">{memory.title}</span><ArrowUpRight aria-hidden="true" className="mt-1 size-3.5 shrink-0" /></Link>
            {memory.description && <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">{memory.description}</p>}
            <p className="text-xs text-muted-foreground">{formatCalendarDate(memory.memory_date)}</p>
          </article>)}
          {(['achievements', 'targets'] as const).flatMap(kind => selectedItems[kind].map(goal => <article key={`${kind}-${goal.id}`} style={{ borderColor: colors.types[kind === 'achievements' ? 'achievement' : 'target'] }} className="min-w-0 space-y-2 border-l-2 pl-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider">{kind === 'achievements' ? 'Achievement' : 'Goal date'}</p>
            <Link to={`/app/goals/${goal.id}`} className="inline-flex max-w-full items-start gap-2 font-medium underline-offset-4 hover:underline"><span className="break-words">{goal.title}</span><ArrowUpRight aria-hidden="true" className="mt-1 size-3.5 shrink-0" /></Link>
            {goal.description && <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">{goal.description}</p>}
          </article>))}
        </div>}
      </aside>
    </div>
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announced}</p>
  </section>
}

function ConnectedCalendar({ birthday, profile }: { birthday: string; profile: Profile }) {
  const entries = useResource(loadCalendarItems)
  if (!entries.data) return <ResourceState loading={entries.loading} error={entries.error} retry={entries.reload} />
  return <WeekCalendar birthday={birthday} chapters={entries.data.chapters} memories={entries.data.memories} goals={entries.data.goals} profile={profile} />
}

export function LifeCalendarPage() {
  const profile = useResource(profilesRepository.get)
  if (profile.loading || profile.error) return <ResourceState loading={profile.loading} error={profile.error} retry={profile.reload} />
  if (!profile.data?.birthday) return <p className="text-sm text-muted-foreground">Add your birthday in <Link to="/app/account" className="underline underline-offset-4">Account Settings</Link> to see your Life Calendar.</p>
  return <ConnectedCalendar profile={profile.data} key={`${profile.data.id}-${profile.data.birthday}`} birthday={profile.data.birthday} />
}
