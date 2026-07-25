# State Management and Data Fetching Architecture

## 1. State classification

1. Server state
2. Client UI state
3. Session/auth state
4. Form state

## 2. Strategy

- Use React Query (or equivalent) for server state caching.
- Use context minimally for app-level concerns.
- Keep feature-local state inside module boundaries.

## 3. Data flow

```mermaid
flowchart LR
    UI[Component] --> HOOK[Feature Hook]
    HOOK --> CACHE[Query Cache]
    CACHE --> API[Backend API]
```

## 4. Example hook pattern

```tsx
export function useOrders(customerId: string) {
  return useQuery({
    queryKey: ["orders", customerId],
    queryFn: () => fetch(`/api/orders?customerId=${customerId}`).then(r => r.json()),
    staleTime: 30_000,
  });
}
```

## 5. Interview questions

1. Redux vs context vs query cache?
2. Optimistic update trade-offs?
3. How do you handle stale data?
4. How do you avoid over-fetching?
5. How do you make APIs resilient in UI?
