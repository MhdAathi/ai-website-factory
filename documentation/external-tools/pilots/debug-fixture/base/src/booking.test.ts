import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canBook } from './booking.ts'

test('rejects a booking that overlaps an existing one', () => {
  assert.equal(canBook([{ start: 540, end: 600 }], { start: 570, end: 630 }), false)
})

test('allows a booking in a free gap', () => {
  assert.equal(canBook([{ start: 540, end: 600 }], { start: 660, end: 720 }), true)
})

test('allows a booking that starts exactly when another ends', () => {
  assert.equal(canBook([{ start: 540, end: 600 }], { start: 600, end: 660 }), true)
})

test('rejects an empty or reversed slot', () => {
  assert.equal(canBook([], { start: 600, end: 600 }), false)
})
