# Messaging, Events, Idempotency, and Outbox

## 1. Why this comes before Saga

Saga depends on reliable messaging and idempotency. Learn these first.

## 2. Queue vs Stream

- Queue: work distribution, task processing.
- Stream: append log, replay, analytics.

## 3. Delivery Semantics

- At-most-once: may lose messages.
- At-least-once: duplicates possible.
- Exactly-once transport is rare/expensive; prefer exactly-once business effect.

## 4. Idempotent Consumer Pattern

Keep processed message IDs and ignore duplicates.

```sql
CREATE TABLE processed_messages (
  message_id NVARCHAR(100) PRIMARY KEY,
  processed_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
```

## 5. Outbox Pattern

Write domain change + event record in same local DB transaction, then publisher pushes event asynchronously.

```mermaid
flowchart LR
    API[Command API] --> DB[(Service DB)]
    DB --> O[(Outbox Table)]
    O --> P[Outbox Publisher]
    P --> B[Message Broker]
    B --> C[Consumers]
```

## 6. .NET Snippet - Idempotent Consumer Guard

```csharp
public async Task HandleAsync(OrderPaidEvent evt, CancellationToken ct)
{
    if (await _idempotencyStore.ExistsAsync(evt.MessageId, ct))
        return;

    await _inventory.ReserveForOrderAsync(evt.OrderId, evt.Items, ct);
    await _idempotencyStore.SaveAsync(evt.MessageId, ct);
}
```

## 7. Retry Strategy

- Exponential backoff with jitter
- Max attempts
- Dead-letter queue for poison messages

## 8. Interview Q&A

1. **Q: Why not direct dual write (DB + broker)?**
   **Answer:** It can fail between steps and create inconsistency. Outbox solves atomicity gap.

2. **Q: How do you guarantee no duplicate business effect?**
   **Answer:** Idempotency key + dedupe store + side-effect guard.

3. **Q: DLQ usage?**
   **Answer:** Park messages that keep failing; investigate and replay safely.
