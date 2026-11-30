## Debug Report: back-to-back bookings rejected

### Reproduction
- **Expected**: `canBook([{540,600}], {600,660})` is `true` (slots are half-open: `end` is exclusive, per the comment in `src/booking.ts`).
- **Actual**: `false`. Test "allows a booking that starts exactly when another ends" fails (`false !== true`).
- **Steps**: `npm test` in the project folder (4 tests, 1 failing).

### Root cause
`overlaps()` in `src/booking.ts` used inclusive comparisons (`a.start <= b.end && b.start <= a.end`), so two slots that only touch at a boundary count as overlapping. For half-open slots the check must be strict.
`overlaps` has two callers: `canBook` (booking.ts) and `findFreeSlots` (availability.ts). The bug was in the shared function, so the availability search was also wrongly hiding the slot right after any booking.

### Fix
`src/booking.ts`: `return a.start < b.end && b.start < a.end` (one line, fixes both callers).

### Prevention
- Added `src/availability.test.ts`: `findFreeSlots` must offer the slot starting exactly when a booking ends (covers the second caller).
- After the fix: `npm test` gives 5 pass, 0 fail.
