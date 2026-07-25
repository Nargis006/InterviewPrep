# Performance and Rendering - Detailed Study

## 1. Goal

Deliver fast initial load and smooth interactions under real production data size.

## 2. Rendering basics

- State update triggers render.
- Parent re-render can cascade to children.
- Optimize where measurable bottlenecks exist.

## 3. Optimization toolkit

1. Memoization (`React.memo`, `useMemo`, `useCallback`)
2. Virtualized lists
3. Lazy loading and route-level code splitting
4. Image optimization and CDN
5. Avoid large synchronous work on main thread

## 4. Scenario

### Scenario A: dashboard with 20k rows

- Use virtualization.
- Debounce filters.
- Move expensive compute to worker/service side.

### Scenario B: slow first load

- Split vendor bundles.
- Defer non-critical modules.
- Add prefetch for next likely route.

## 5. Edge cases

1. Over-memoization increasing complexity and stale closures
2. Unstable props defeating memoization
3. Rendering huge hidden DOM trees
4. Re-computing selectors per render

## 6. Interview questions

1. When should you not use `useMemo`?
2. How to profile re-renders effectively?
3. CSR vs SSR vs SSG trade-offs?
4. How to optimize large table performance?
5. Which web vitals matter most for enterprise apps?

## 7. Practice tasks

1. Add virtualized table for large dataset.
2. Profile and remove top two render bottlenecks.
3. Add route-level code splitting.
