# Data Access, EF Core, SQL - Detailed Study

## 1. Goal

Build data access layers that preserve correctness and scale predictably.

## 2. Core concepts

1. Access-pattern-first schema design
2. Index design and query plans
3. EF Core projection and tracking strategy
4. Transactions and isolation level considerations
5. Read/write split at scale

## 3. EF Core good patterns

- Use `AsNoTracking()` for read-only endpoints.
- Project only needed fields.
- Use explicit transactions for multi-step write workflows.

Example:

```csharp
var orders = await _db.Orders
    .AsNoTracking()
    .Where(x => x.CustomerId == customerId)
    .OrderByDescending(x => x.CreatedAt)
    .Select(x => new OrderSummaryDto(x.Id, x.Status, x.TotalAmount))
    .Take(20)
    .ToListAsync(ct);
```

## 4. Scenarios

### Scenario A: Slow order list API

Fix path:

1. Add index `(CustomerId, CreatedAt DESC)`
2. Move to projection DTO
3. Add pagination keyset

### Scenario B: Write-heavy inventory updates

- Reduce transaction duration.
- Use batching and command queue if needed.

## 5. Edge cases

1. N+1 query explosion with lazy loading
2. Long transactions causing deadlocks
3. Missing unique constraints for business invariants
4. Lock escalation under heavy writes

## 6. Interview questions

1. SQL vs NoSQL split for order system?
2. How to diagnose EF-generated slow queries?
3. How do you avoid N+1 issues?
4. What is keyset pagination and why use it?
5. How do you plan safe schema migrations?

## 7. Practice tasks

1. Profile one slow query with execution plan.
2. Convert a tracked query to no-tracking projection.
3. Add proper indexes for top three read paths.
