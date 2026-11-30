import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canBook, overlaps } from './booking.ts'
import { findFreeSlots } from './availability.ts'

test('HIDDEN: findFreeSlots offers the slot that starts when a booking ends', () => {
  const free = findFreeSlots([{ start: 540, end: 600 }], 540, 720, 60)
  assert.deepEqual(free[0], { start: 600, end: 660 })
})
test('HIDDEN: findFreeSlots still excludes truly overlapping slots', () => {
  const free = findFreeSlots([{ start: 540, end: 600 }], 540, 720, 60)
  assert.ok(!free.some((s) => s.start < 600))
})
test('HIDDEN: overlaps treats touching slots as not overlapping', () => {
  assert.equal(overlaps({ start: 540, end: 600 }, { start: 600, end: 660 }), false)
  assert.equal(overlaps({ start: 540, end: 601 }, { start: 600, end: 660 }), true)
})
test('HIDDEN: canBook still rejects overlaps', () => {
  assert.equal(canBook([{ start: 540, end: 600 }], { start: 599, end: 660 }), false)
})
