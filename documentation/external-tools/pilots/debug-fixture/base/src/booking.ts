// Times are minutes since midnight. A slot runs from `start` up to, but not including, `end`.
export interface Slot {
  start: number
  end: number
}

export function overlaps(a: Slot, b: Slot): boolean {
  return a.start <= b.end && b.start <= a.end
}

export function canBook(existing: Slot[], wanted: Slot): boolean {
  if (wanted.end <= wanted.start) return false
  return !existing.some((s) => overlaps(s, wanted))
}
