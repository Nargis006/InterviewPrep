# State Management and Data Fetching - Detailed Study

## 1. State categories

1. Server state
2. UI local state
3. Global session/app state
4. Form state

## 2. Practical architecture

- Use query library for server state caching and retries.
- Keep global state minimal.
- Keep feature-specific state local.

## 3. Data flow pattern

```mermaid
flowchart LR
    UI[Component] --> Hook[Feature Hook]
    Hook --> Cache[Query Cache]
    Cache --> API[Backend API]
```

## 4. Example

```tsx
export function useCustomerOrders(customerId: string) {
  return useQuery({
    queryKey: ["orders", customerId],
    queryFn: () => fetch(`/api/orders?customerId=${customerId}`).then(r => r.json()),
    staleTime: 30000,
    retry: 2,
  });
}
```

## 5. Scenarios

### Scenario A: stale order status shown to users

- Add cache invalidation after mutation.
- Use background refetch interval for critical status views.

### Scenario B: optimistic update mismatch

- Apply rollback on mutation failure.
- Show pending/failed states in UI.

## 6. Edge cases

1. Overly broad query keys causing cache collision
2. Infinite re-fetch loop due to unstable dependencies
3. Coupling business logic inside view components
4. Silent stale cache in critical business screens

## 7. Interview questions

1. Redux vs context vs query cache trade-offs?
2. How do you handle optimistic updates safely?
3. How do you keep cache consistency after writes?
4. How to avoid over-fetching?
5. What state should never be global?

## 8. Practice tasks

1. Implement query key strategy for one module.
2. Add optimistic mutation with rollback.
3. Add stale-state indicator in UI.
