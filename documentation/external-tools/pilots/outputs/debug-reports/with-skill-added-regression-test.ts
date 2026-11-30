import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findFreeSlots } from './availability.ts'

test('offers the slot that starts exactly when a booking ends', () => {
  const free = findFreeSlots([{ start: 540, end: 600 }], 540, 660, 60)
  assert.deepEqual(free.map((s) => s.start), [600])
})
