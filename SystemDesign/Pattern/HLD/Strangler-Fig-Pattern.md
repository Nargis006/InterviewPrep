# Strangler Fig Pattern - Complete Interview Notes

## 1. What Is Strangler Fig Pattern?

The Strangler Fig pattern is a **gradual legacy modernization strategy**:

- Keep legacy system running.
- Route selected functionality to new services incrementally.
- Slowly "strangle" old modules until full replacement.

Why interviewers like this topic:

- It shows practical migration thinking, not greenfield fantasy.
- It balances business continuity, risk, and delivery speed.

## 2. Why Not Big-Bang Rewrite?

Big-bang rewrites often fail due to:

- Scope explosion
- Hidden legacy business rules
- Long lead time with no user value
- High cutover risk

Strangler approach gives:

- Early wins
- Controlled rollback
- Better observability by phase

## 3. Migration Architecture

```mermaid
flowchart LR
    U[Users/Clients] --> G[API Gateway / BFF]
    G -->|Old routes| L[Legacy Monolith]
    G -->|New routes| N1[New Service A]
    G -->|New routes| N2[New Service B]

    L --> DB1[(Legacy DB)]
    N1 --> DB2[(Service DB A)]
    N2 --> DB3[(Service DB B)]

    L -. CDC / Events .-> N1
    L -. CDC / Events .-> N2
```

Core idea:

- A routing layer (gateway/BFF) decides old vs new path.

## 4. Migration Phases

1. **Discover and map domain boundaries**
   - Identify bounded contexts (orders, billing, catalog).
2. **Create anti-corruption layer (ACL)**
   - Shield new services from legacy schema and behaviors.
3. **Route reads first (safe path)**
   - Move low-risk read endpoints to new service.
4. **Route writes with dual-write avoidance patterns**
   - Prefer outbox + CDC instead of ad-hoc dual writes.
5. **Decommission legacy module**
   - Freeze old paths, backfill, then remove code.

## 5. Flow Diagram for One Endpoint Migration

```mermaid
sequenceDiagram
    participant Client
    participant Gateway
    participant Legacy
    participant NewSvc

    Client->>Gateway: GET /orders/123
    alt feature flag OFF
        Gateway->>Legacy: Forward request
        Legacy-->>Gateway: response
    else feature flag ON
        Gateway->>NewSvc: Forward request
        NewSvc-->>Gateway: response
    end
    Gateway-->>Client: response
```

## 6. Key Patterns Used Alongside Strangler

- API Gateway / BFF
- Feature flags
- Branch-by-abstraction
- Event-driven synchronization
- Outbox pattern
- Anti-corruption layer

## 7. Data Migration Strategies

## Strategy A: On-demand read-through

- New service checks own DB.
- If missing, reads legacy and caches/persists transformed copy.

Pros: simple start.
Cons: lazy migration latency spikes.

## Strategy B: Backfill + CDC

- Historical data backfilled once.
- Ongoing changes synced via CDC/event stream.

Pros: predictable cutover.
Cons: infra complexity.

## 8. C# Snippet - Gateway Route Switch with Feature Flag

```csharp
app.MapGet("/orders/{id}", async (
    string id,
    IFeatureManager featureManager,
    ILegacyOrderClient legacyClient,
    INewOrderClient newClient) =>
{
    bool useNewService = await featureManager.IsEnabledAsync("orders-read-new-service");

    if (useNewService)
    {
        var result = await newClient.GetOrderAsync(id);
        return result is null ? Results.NotFound() : Results.Ok(result);
    }

    var legacyResult = await legacyClient.GetOrderAsync(id);
    return legacyResult is null ? Results.NotFound() : Results.Ok(legacyResult);
});
```

## 9. C# Snippet - Anti-Corruption Mapper

```csharp
public sealed class LegacyOrderMapper
{
    public NewOrderDto Map(LegacyOrderRow row)
    {
        return new NewOrderDto
        {
            OrderId = row.ORDER_NO,
            CustomerId = row.CUST_ID,
            Currency = NormalizeCurrency(row.CURR_CODE),
            TotalAmount = decimal.Parse(row.TOTAL_TEXT, CultureInfo.InvariantCulture),
            Status = MapStatus(row.STATE_CODE)
        };
    }

    private static string NormalizeCurrency(string? code) =>
        string.IsNullOrWhiteSpace(code) ? "USD" : code.Trim().ToUpperInvariant();

    private static string MapStatus(int code) => code switch
    {
        0 => "Pending",
        1 => "Paid",
        2 => "Shipped",
        _ => "Unknown"
    };
}
```

## 10. Real-World Example

## E-commerce monolith to microservices

- Start with **catalog** (read-heavy, lower transactional complexity).
- Keep checkout in monolith initially.
- Introduce `CatalogService` with own DB and search index.
- Route `GET /products/*` traffic gradually.
- Measure error/latency/cost before expanding to cart/orders.

When to use:

- Legacy system is critical and cannot be replaced at once.
- Team can run both old and new for a transition period.

When not to use:

- Legacy code is tiny and low-risk to replace.
- No ownership/support for legacy during migration.

## 11. Risks and Mitigations

- **Data divergence** -> use outbox + CDC and reconciliation jobs.
- **Inconsistent auth rules** -> centralize auth in gateway.
- **Hidden business rules** -> log and replay production-like traffic.
- **Dual operational overhead** -> strong runbooks and SLO ownership.

## 12. Metrics to Track During Migration

- Route split percentage (old vs new)
- Error rate delta between paths
- p95 latency delta
- Data mismatch count
- Rollback frequency
- MTTR for migration incidents

## 13. Interview Answer Template (Strangler)

1. Explain why incremental migration is safer.
2. Identify bounded context to migrate first.
3. Add routing and feature flags.
4. Define data sync method and verification strategy.
5. Explain rollout/rollback and observability.

## 14. Advanced Discussion Points

- Shadow traffic validation before full cutover.
- Contract testing between gateway and new service.
- Canary by tenant/region for risk control.
- Cost management: avoid long-term duplicate infrastructure.

## 15. Interview Questions and How To Answer

1. **Q: What module should you migrate first?**
   **Answer:** Choose low-coupled, high-value, low-transaction-risk module (often read-heavy, such as catalog/profile).

2. **Q: How do you avoid inconsistent dual writes?**
   **Answer:** Avoid direct dual writes; use transactional outbox in source system and CDC/event consumers in target.

3. **Q: What is anti-corruption layer?**
   **Answer:** Translation boundary that converts legacy models/protocols into clean new-domain models so legacy complexity does not leak.

4. **Q: How do you prove readiness before cutover?**
   **Answer:** Shadow reads, reconciliation checks, SLO parity, canary rollout, and rollback playbook.

5. **Q: Main reason strangler fails?**
   **Answer:** Missing domain decomposition and weak ownership, leading to indefinite "half-migrated" architecture.

## 16. 30-Second Interview Summary

"Strangler Fig pattern modernizes legacy systems incrementally by routing selected capabilities from monolith to new services behind a gateway. I use bounded contexts, feature flags, ACL mapping, and event-based data sync to reduce risk. Success is measured by SLO parity, low mismatch rates, and controlled decommissioning of old modules."