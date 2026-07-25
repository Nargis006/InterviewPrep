# React Performance Optimization and Rendering

## 1. Performance architecture principles

- Minimize unnecessary renders
- Split bundles by route/feature
- Measure before optimizing
- Focus on user-perceived latency

## 2. Optimization toolkit

1. `React.memo`
2. `useMemo`, `useCallback` (only where useful)
3. Virtualization for long lists
4. Lazy loading and code splitting
5. Image and asset optimization

## 3. Rendering flow

```mermaid
flowchart LR
    EVT[User Event] --> ST[State Update]
    ST --> RN[Render Phase]
    RN --> CM[Commit Phase]
    CM --> PAINT[Browser Paint]
```

## 4. Interview questions

1. Why can overuse of memoization hurt?
2. How do you profile re-renders?
3. SSR vs CSR vs SSG trade-offs?
4. How do you optimize list-heavy dashboards?
5. What Web Vitals matter for enterprise apps?
