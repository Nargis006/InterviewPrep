# Distributed Messaging, Outbox, and Saga in .NET

## 1. Why this matters

Microservices fail if messaging reliability is weak.

## 2. Core topics

1. At-least-once semantics
2. Idempotent consumers
3. Transactional outbox
4. Saga orchestration/choreography
5. Dead-letter and replay strategies

## 3. Outbox flow

```mermaid
sequenceDiagram
    participant API
    participant DB
    participant OutboxWorker
    participant Broker
    participant Consumer

    API->>DB: Save order + outbox event (single transaction)
    OutboxWorker->>DB: Poll pending events
    OutboxWorker->>Broker: Publish event
    Broker->>Consumer: Deliver event
    Consumer-->>Broker: Ack
```

## 4. Idempotent consumer snippet

```csharp
public async Task HandleAsync(OrderPlaced evt, CancellationToken ct)
{
    if (await _processedMessageStore.ExistsAsync(evt.MessageId, ct))
        return;

    await _shipmentService.CreateShipmentAsync(evt.OrderId, ct);
    await _processedMessageStore.MarkProcessedAsync(evt.MessageId, ct);
}
```

## 5. Real-world use case

Checkout flow across order, inventory, payment:

- Use saga to coordinate steps
- On payment failure, run compensations
- Keep user informed via order status transitions

## 6. Interview questions

1. Why avoid dual write DB + broker directly?
2. How do you detect duplicate event handling?
3. Saga orchestration vs choreography?
4. How to recover from partial failure?
5. How to audit distributed transaction progress?
