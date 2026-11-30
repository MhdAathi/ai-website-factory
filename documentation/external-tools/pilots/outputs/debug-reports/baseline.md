# Report: booking back-to-back failure

**Failing test:** `allows a booking that starts exactly when another ends` (src/booking.test.ts).

**Cause:** `overlaps()` in `src/booking.ts` used inclusive comparisons (`a.start <= b.end && b.start <= a.end`). The file's own comment says slots are half-open (`start` inclusive, `end` exclusive), so a slot ending at 600 and one starting at 600 do not overlap. The inclusive check treated them as overlapping, so `canBook` rejected the adjacent booking.

**Fix:** one line in `src/booking.ts`, changed to strict comparisons: `return a.start < b.end && b.start < a.end`.

**Other callers:** `overlaps` is shared. `findFreeSlots` in `src/availability.ts` also calls it. It had the same bug, because back-to-back candidate slots were wrongly dropped as busy. The single fix covers both. No other callers exist.

**Result:** `npm test` gives 4 pass, 0 fail.

Not added: a new test for `findFreeSlots`. Add one if you want that path covered.

Summary:
1. Cause: `overlaps` used `<=` on half-open slots, so touching slots counted as overlapping.
2. Fix: changed to `<` in `src/booking.ts` (one line).
3. Side effect: `findFreeSlots` had the same bug and is fixed by the same change.
4. Verified: `npm test` passes 4/4.
