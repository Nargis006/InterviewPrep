# Quick Revision - State and Data Fetching

## Must remember

1. Distinguish server state from UI state.
2. Query keys must be stable and specific.
3. Invalidate or update cache after mutations.
4. Use optimistic updates only with rollback plan.
5. Keep global state minimal.

## Interview one-liner

"I separate server state from UI state, use predictable query caching/invalidation, and keep state boundaries aligned with feature ownership."
