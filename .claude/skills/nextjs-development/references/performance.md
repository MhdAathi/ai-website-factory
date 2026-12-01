# Performance priorities

Work top to bottom. Earlier items usually cost the most time for users, and later ones rarely matter until the earlier ones are fixed. Measure before micro-optimising.

## 1. Waterfalls (biggest impact)
- Start independent requests together (`Promise.all`) instead of awaiting them one after another.
- Move an `await` into the branch that needs it. Don't block the whole component on data only one branch uses.
- Never `await` inside a loop over independent items. Map to promises, then await them all.
- Wrap slow, non-critical sections in `<Suspense>` so the rest of the page streams first.
- Use React `cache()` to deduplicate the same data read across components in one request.

## 2. Bundle size
- Keep `"use client"` at the leaves. Each boundary pulls its whole import tree into the browser.
- Import from the module itself, not a barrel `index.ts` that re-exports a folder.
- Load heavy client-only widgets (maps, editors, charts) with `next/dynamic` when they're below the fold or behind an interaction.
- Don't add a library for something a few lines, the platform or an installed package already does (see `coding-standards.md`).
- Check the route sizes printed by `npm run build` after adding a dependency.

## 3. Server work
- Select only the fields the page renders, and pass only those to Client Components. Every prop crossing the boundary is serialised into the HTML.
- Cache data that doesn't change per request, as the project's caching mode allows (see SKILL.md step 5).
- Avoid N+1 reads. Fetch related data in one query or batch.

## 4. Client data and re-renders
- Prefer server-fetched data over `useEffect` fetching.
- Derive values during render instead of syncing them into state.
- Use `useTransition` for non-urgent updates such as filtering large lists.
- Virtualise very long lists, or use `content-visibility: auto`.
- Use `memo`, `useMemo` and `useCallback` only after profiling shows a real re-render cost.

## 5. Loading assets
- Give images explicit dimensions or an aspect ratio; layout shift hurts CLS.
- Load only the LCP image eagerly. Lazy-load the rest (the `next/image` default).
- Self-host fonts with `next/font`, subset them, and limit weights and axes to what the design uses.
- Load third-party scripts with `next/script`, using the most deferred strategy that still works (`lazyOnload`, then `afterInteractive`).

## 6. Animation, 3D and charts
- CSS transitions first. Motion only beyond them, with `LazyMotion` and `m` (about 15 KB less than `motion`).
- One motion engine per project. GSAP inside `useGSAP` so it cleans up.
- Animate `transform` and `opacity` only, and reserve space for anything that animates in, so CLS stays below 0.1.
- 3D (about +240 KB gzip), Rive and Recharts (about +97 KB each): `next/dynamic` with `ssr: false`, a static fallback, and only on routes that need them.
- Pause canvases and loops offscreen and when the tab is hidden. Respect `prefers-reduced-motion`.
- Build motion from the spec in `design-system.md` (`ui-ux-design/references/motion-principles.md`): CSS transitions for hover, press, menus and reveals; keep them interruptible; cleanup timelines, observers and listeners on unmount; no scroll-linked JavaScript where `IntersectionObserver` or CSS suffices.
- Runtimes that fetch WASM from a CDN (Rive, dotLottie): self-host the file or allow it in the CSP.
