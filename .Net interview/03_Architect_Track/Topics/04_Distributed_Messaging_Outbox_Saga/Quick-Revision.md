# Quick Revision - Messaging, Outbox, Saga

## Core memory points

1. Outbox solves atomicity gap.
2. Assume duplicate delivery, design idempotently.
3. Saga = local transactions + compensations.
4. Monitor stuck and failed compensations.
5. Version event contracts intentionally.

## Interview one-liner

"I use transactional outbox and idempotent consumers to guarantee reliable side effects, and saga patterns to coordinate cross-service workflows with safe compensation."
