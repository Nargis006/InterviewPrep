# Saga Pattern - Complete Interview Notes

## 1. What Is Saga Pattern?

Saga is a way to manage **distributed transactions across multiple services** without 2PC.

A saga is a sequence of local transactions:

- Each step commits in its own service DB.
- If a later step fails, compensating actions undo prior steps semantically.

Use when:

- One business operation spans multiple services.
- Strong global ACID transaction is impractical.

## 2. Example Scenario: E-commerce Checkout

Services:

- `OrderService`
- `InventoryService`
- `PaymentService`
- `ShippingService`

Business flow:

1. Create order (PENDING)
2. Reserve inventory
3. Charge payment
4. Create shipment
5. Mark order CONFIRMED

If payment fails, release inventory and cancel order.

## 3. Choreography vs Orchestration

## Choreography

- Services react to events.
- No central coordinator.

Pros: loose coupling.
Cons: flow visibility gets hard at scale.

## Orchestration

- Central saga orchestrator drives steps.

Pros: explicit workflow, easier auditing/retry.
Cons: orchestrator can become central complexity point.

## 4. Flow Diagram - Orchestrated Saga

```mermaid
sequenceDiagram
    participant Client
    participant Orchestrator
    participant Order
    participant Inventory
    participant Payment
    participant Shipping

    Client->>Orchestrator: PlaceOrder
    Orchestrator->>Order: CreatePendingOrder
    Order-->>Orchestrator: OrderCreated
    Orchestrator->>Inventory: ReserveItems
    Inventory-->>Orchestrator: Reserved
    Orchestrator->>Payment: Charge
    alt payment success
        Payment-->>Orchestrator: Charged
        Orchestrator->>Shipping: CreateShipment
        Shipping-->>Orchestrator: ShipmentCreated
        Orchestrator->>Order: ConfirmOrder
        Orchestrator-->>Client: Success
    else payment failed
        Payment-->>Orchestrator: ChargeFailed
        Orchestrator->>Inventory: ReleaseItems (compensate)
        Orchestrator->>Order: CancelOrder (compensate)
        Orchestrator-->>Client: Failed
    end
```

## 5. State Machine Model

Saga has explicit states:

- `Started`
- `InventoryReserved`
- `PaymentCharged`
- `ShipmentCreated`
- `Completed`
- `Compensating`
- `Failed`

Interview point:

- Persist saga state durably (DB + idempotent transitions).

## 6. Implementation Essentials

- Idempotency keys for commands/events
- Outbox pattern for reliable event publishing
- Retry with backoff for transient failures
- Dead-letter queue for poison messages
- Timeout handling (step-wise and overall saga timeout)

## 7. C# Orchestrator Snippet (Simplified)

```csharp
public sealed class CheckoutSagaOrchestrator
{
    private readonly IOrderService _order;
    private readonly IInventoryService _inventory;
    private readonly IPaymentService _payment;
    private readonly IShippingService _shipping;

    public CheckoutSagaOrchestrator(
        IOrderService order,
        IInventoryService inventory,
        IPaymentService payment,
        IShippingService shipping)
    {
        _order = order;
        _inventory = inventory;
        _payment = payment;
        _shipping = shipping;
    }

    public async Task<CheckoutResult> ExecuteAsync(CheckoutCommand cmd, CancellationToken ct)
    {
        string orderId = await _order.CreatePendingAsync(cmd.CustomerId, cmd.Items, ct);

        try
        {
            await _inventory.ReserveAsync(orderId, cmd.Items, ct);
            await _payment.ChargeAsync(orderId, cmd.PaymentToken, cmd.TotalAmount, ct);
            await _shipping.CreateShipmentAsync(orderId, cmd.Address, ct);
            await _order.ConfirmAsync(orderId, ct);

            return CheckoutResult.Success(orderId);
        }
        catch (Exception)
        {
            // Compensation order matters and each compensation should be idempotent.
            await SafeCompensate(() => _shipping.CancelShipmentAsync(orderId, ct));
            await SafeCompensate(() => _payment.RefundIfChargedAsync(orderId, ct));
            await SafeCompensate(() => _inventory.ReleaseAsync(orderId, ct));
            await SafeCompensate(() => _order.CancelAsync(orderId, ct));
            return CheckoutResult.Failed(orderId);
        }
    }

    private static async Task SafeCompensate(Func<Task> compensation)
    {
        try { await compensation(); }
        catch { /* log and alert; do not throw away saga context */ }
    }
}
```

## 8. Outbox Pattern Example (SQL + Worker)

```sql
CREATE TABLE outbox_events (
  id UNIQUEIDENTIFIER PRIMARY KEY,
  aggregate_id NVARCHAR(100) NOT NULL,
  event_type NVARCHAR(100) NOT NULL,
  payload NVARCHAR(MAX) NOT NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  published BIT NOT NULL DEFAULT 0
);
```

Worker logic:

1. Read unpublished events in batches.
2. Publish to broker.
3. Mark as published in same DB transaction boundary pattern.

## 9. Choreography Diagram

```mermaid
flowchart LR
    O[Order Created Event] --> I[Inventory Service]
    I -->|Inventory Reserved Event| P[Payment Service]
    P -->|Payment Charged Event| S[Shipping Service]
    P -->|Payment Failed Event| C[Compensation Handlers]
    C --> I2[Inventory Release]
    C --> O2[Order Cancel]
```

## 10. Real-World Use Cases

- E-commerce checkout
- Travel booking (flight + hotel + car)
- Loan origination workflows
- Subscription activation with billing + provisioning

When to avoid saga:

- Single database transaction is enough.
- Compensation is legally impossible or too dangerous (some financial domains may require stricter ledger design).

## 11. Common Failure Modes

- Missing idempotency -> duplicate charges/reservations
- Compensation not symmetric with forward action
- No timeout policy -> stuck in intermediate states
- Poor observability -> impossible debugging across services

## 12. Observability for Sagas

Track:

- Saga completion rate
- Compensation rate
- Median and p95 saga duration
- Step failure distribution
- Stuck saga count by state

Include correlation IDs across all messages.

## 13. Interview Questions and How To Answer

1. **Q: Why not use 2PC?**
   **Answer:** 2PC introduces coordination bottlenecks, reduced availability, and limited support across heterogeneous systems. Saga provides eventual consistency with compensations.

2. **Q: Choreography or orchestration?**
   **Answer:** Start with orchestration for complex multi-step flows needing visibility and control; choreography works for smaller, loosely coupled flows.

3. **Q: How do you prevent duplicate payment requests?**
   **Answer:** Idempotency keys at payment API + dedupe store + exactly-once business effect strategy.

4. **Q: What if compensation fails?**
   **Answer:** Persist saga state, retry compensation with backoff, dead-letter unresolved cases, and alert for manual intervention.

5. **Q: Is Saga eventually consistent?**
   **Answer:** Yes. Intermediate states are acceptable; business invariants are restored by eventual completion/compensation.

## 14. 30-Second Interview Summary

"Saga coordinates a distributed business transaction as a sequence of local commits with compensating actions instead of global ACID. I design it with idempotent steps, durable saga state, outbox-driven messaging, retries, and observability. For complex flows, I prefer orchestration to keep control, auditability, and recovery simple."