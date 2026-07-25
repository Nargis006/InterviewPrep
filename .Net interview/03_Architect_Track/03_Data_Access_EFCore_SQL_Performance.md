# Data Access, EF Core, and SQL Performance

## 1. Architect concerns

- Data correctness first
- Query efficiency at scale
- Migration and schema evolution safety
- Isolation and transaction boundaries

## 2. EF Core patterns

1. Aggregate-focused repositories
2. Read/write split for high scale
3. Avoid N+1 and over-fetching
4. Compiled queries for hotspots
5. Connection resilience and retries

## 3. Example optimized query

```csharp
public static readonly Func<AppDbContext, Guid, Task<OrderSummary?>> GetOrderSummary =
    EF.CompileAsyncQuery((AppDbContext db, Guid orderId) =>
        db.Orders
          .Where(o => o.Id == orderId)
          .Select(o => new OrderSummary(o.Id, o.Status, o.TotalAmount, o.CreatedAt))
          .FirstOrDefault());
```

## 4. SQL design checklist

- Index for top queries
- Keep transactions short
- Avoid cross-aggregate distributed locks
- Plan archival and retention

## 5. Real-world use case

Order history screen at high traffic:

- Use covering index for customer + created date
- Use pagination keyset strategy
- Cache top customer views

## 6. Interview questions

1. Why is N+1 dangerous and how to detect?
2. When to use raw SQL over EF query?
3. How do you plan zero-downtime DB migrations?
4. How to model transactions across services?
5. How to choose partition key?
