import { CheckCircle2, Circle, CirclePause, LockKeyhole, Play, X } from 'lucide-react'
import { progressionState } from '../../lib/lifepath'
import type { GoalStatus } from '../../types/database'

const icons = { available: Circle, blocked: LockKeyhole, active: Play, completed: CheckCircle2, paused: CirclePause, abandoned: X }
const colors = {
  planned: 'border-blue-600 bg-blue-100 text-blue-950',
  active: 'border-yellow-600 bg-yellow-100 text-yellow-950',
  completed: 'border-green-600 bg-green-100 text-green-950',
  paused: 'border-purple-600 bg-purple-100 text-purple-950',
  abandoned: 'border-red-600 bg-red-100 text-red-950',
}
const labels = { planned: 'Planned', active: 'In Progress', completed: 'Completed', paused: 'Paused', abandoned: 'Abandoned' }
export function ProgressionBadge({ status, locked }: { status: GoalStatus; locked: number }) {
  const state = progressionState(status, locked)
  const Icon = icons[status === 'planned' ? 'available' : status]
  return <span className="inline-flex flex-wrap gap-1">
    <span data-progression={state} className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold ${colors[status]}`}><Icon size={12} aria-hidden="true" />{labels[status]}</span>
    {state === 'blocked' && <span className="inline-flex items-center gap-1 rounded-full border border-orange-600 bg-orange-100 px-2 py-1 text-xs font-semibold text-orange-950"><LockKeyhole size={12} aria-hidden="true" />Blocked</span>}
  </span>
}
