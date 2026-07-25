# HLD Terminology Glossary (One-Place Reference)

Use this file whenever a term appears in HLD notes.

## A

- **ACID**: Transaction guarantees in databases: Atomicity, Consistency, Isolation, Durability.
- **Anti-Entropy**: Replica repair/sync process to converge divergent data.
- **AP (Availability + Partition tolerance)**: System keeps responding during partition, may return stale data.

## B

- **Backpressure**: Slowing producers when consumers are overloaded.
- **Bulkhead**: Isolation boundary that prevents one failing component from taking down others.

## C

- **CAP Consistency**: Read sees latest successful write globally.
- **CP (Consistency + Partition tolerance)**: During partition, correctness prioritized over availability.
- **CRDT**: Conflict-free replicated data type; merge-safe distributed data structures.

## D

- **Durability**: Committed data survives failures.
- **DLQ (Dead Letter Queue)**: Queue for messages that repeatedly fail processing.

## E

- **Eventual Consistency**: Replicas may differ temporarily but converge later.

## I

- **Idempotency**: Repeating same request/event does not change final result after first success.
- **Isolation**: Concurrent transactions do not corrupt each other.

## L

- **Linearizability**: Strong consistency where operations appear instantaneously ordered.

## O

- **Outbox Pattern**: Save DB change and event record atomically, publish event asynchronously later.

## P

- **Partition Tolerance**: System continues despite network splits.
- **Quorum**: Minimum replica votes/acks needed for operation success.

## R

- **RPO**: Maximum acceptable data loss window after disaster.
- **RTO**: Maximum acceptable recovery time after disaster.

## S

- **SAGA**: Distributed transaction pattern using local transactions and compensations.
- **SLA**: Contractual service commitment.
- **SLI**: Measured metric for service behavior.
- **SLO**: Target objective for SLI.

## V

- **Vector Clock**: Version metadata to reason about causality/conflicts in distributed updates.
