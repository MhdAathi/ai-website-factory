import { overlaps, type Slot } from './booking.ts'

// Every `step` minutes between dayStart and dayEnd, the slots of `duration` minutes that are still free.
export function findFreeSlots(
  existing: Slot[],
  dayStart: number,
  dayEnd: number,
  duration: number,
  step = 15,
): Slot[] {
  const free: Slot[] = []
  for (let t = dayStart; t + duration <= dayEnd; t += step) {
    const candidate = { start: t, end: t + duration }
    if (!existing.some((s) => overlaps(s, candidate))) free.push(candidate)
  }
  return free
}
