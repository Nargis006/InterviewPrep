# Distributed Messaging, Outbox, Saga - Detailed Study

## 1. Why this topic is critical

Distributed systems fail mostly at service boundaries. Reliability here is non-negotiable.

## 2. Core concepts

1. At-least-once delivery
2. Idempotent consumers
3. Transactional outbox
4. Saga orchestration/choreography
5. Compensating transactions

## 3. Outbox architecture

```mermaid
flowchart LR
    API[Order API] --> TX[(DB Tx: Order + Outbox)]
    TX --> OUT[Outbox Table]
    OUT --> PUB[Publisher Worker]
    PUB --> BUS[Message Broker]
    BUS --> CON[Consumers]
```

## 4. Idempotency snippet

```csharp
public async Task ConsumeAsync(OrderCreated msg, CancellationToken ct)
{
    if (await _messageLog.ExistsAsync(msg.MessageId, ct))
        return;

    await _inventory.ReserveAsync(msg.OrderId, msg.Items, ct);
    await _messageLog.MarkAsync(msg.MessageId, ct);
}
```

## 5. Scenarios

### Scenario A: payment fails after inventory reserve

- Saga triggers compensation:
  1. Refund if charged
  2. Release inventory
  3. Cancel order

### Scenario B: consumer crashes after processing but before ack

- Message redelivered
- Idempotency store prevents double side effects

## 6. Edge cases

1. Outbox publisher stuck due to poison event
2. Duplicate processing due to redelivery
3. Compensation failure requiring manual intervention queue
4. Event schema version mismatch between services

## 7. Interview questions

1. Why is outbox better than dual write?
2. How do you design idempotent consumers?
3. Orchestration vs choreography in saga?
4. How do you monitor stuck saga states?
5. How do you evolve event contracts safely?

## 8. Practice tasks

1. Implement outbox table + publisher background worker.
2. Add idempotency key handling in one consumer.
3. Implement one saga with one compensation path.
