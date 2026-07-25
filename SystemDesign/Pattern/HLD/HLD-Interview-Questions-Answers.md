# HLD Interview Questions and How To Answer (Master Playbook)

Use this as your rapid revision + mock interview answer bank.

## A. Requirement Clarification

1. **Q: What do you ask first in an HLD interview?**
   **How to answer:**
   - Clarify functional scope (core user actions).
   - Clarify non-functional goals (latency, availability, consistency, scale).
   - Clarify constraints (budget, compliance, time-to-market, team size).

2. **Q: Why is requirement clarification important?**
   **How to answer:**
   - It avoids over-design.
   - It shows decision-making discipline.
   - It justifies trade-offs later.

## B. Estimation and Capacity

3. **Q: How do you estimate scale quickly?**
   **How to answer:**
   - Estimate DAU/MAU and peak concurrency.
   - Convert to read/write QPS.
   - Estimate payload size -> bandwidth.
   - Estimate daily storage and growth.

4. **Q: What if estimates are uncertain?**
   **How to answer:**
   - State assumptions explicitly.
   - Design for 10x headroom using horizontal scale.
   - Add autoscaling and progressive rollout.

## C. API and Service Boundaries

5. **Q: How do you split microservices?**
   **How to answer:**
   - Use bounded contexts from domain model.
   - Separate ownership and lifecycle.
   - Minimize synchronous cross-service dependencies.

6. **Q: REST vs gRPC?**
   **How to answer:**
   - REST for external/public APIs and simplicity.
   - gRPC for internal low-latency typed contracts.
   - Mention observability and schema evolution requirements.

## D. Data Design

7. **Q: SQL or NoSQL?**
   **How to answer:**
   - SQL for strong relational consistency, joins, transactional workflows.
   - NoSQL for massive scale, flexible schema, high write throughput.
   - Hybrid is common: pick per service use case.

8. **Q: How do you design schema for scale?**
   **How to answer:**
   - Access-pattern-first schema.
   - Proper indexing and partition key selection.
   - Avoid hot partitions; plan archival.

9. **Q: How do you handle cross-service transactions?**
   **How to answer:**
   - Use Saga + outbox + idempotency.
   - Accept eventual consistency across boundaries.

## E. Caching and Performance

10. **Q: Where do you cache?**
    **How to answer:**
    - CDN for static/global content.
    - Redis/memory for hot reads.
    - Service-local cache for ultra-low latency.
    - Define invalidation strategy.

11. **Q: Biggest cache risks?**
    **How to answer:**
    - Stale data, stampede, inconsistency.
    - Mitigate with TTL jitter, locks, background refresh.

## F. Messaging and Async

12. **Q: Queue vs stream?**
    **How to answer:**
    - Queue for task distribution and work balancing.
    - Stream for event log, replay, real-time analytics.

13. **Q: How do you make consumers safe for retries?**
    **How to answer:**
    - Idempotency keys.
    - Dedupe store.
    - Commutative/merge-safe operations when possible.

## G. Reliability and Resilience

14. **Q: How do you handle service outages?**
    **How to answer:**
    - Timeouts + retries + circuit breakers.
    - Bulkhead isolation.
    - Graceful degradation and fallback responses.

15. **Q: What is graceful degradation?**
    **How to answer:**
    - Keep core flows alive while non-critical features degrade (e.g., disable recommendations during incidents).

16. **Q: How to design for disaster recovery?**
    **How to answer:**
    - Define RTO/RPO.
    - Multi-region strategy (active-passive/active-active).
    - Periodic backup restore drills and failover tests.

## H. Security and Compliance

17. **Q: Security checklist for architecture?**
    **How to answer:**
    - AuthN/AuthZ, least privilege.
    - Encryption in transit and at rest.
    - Secrets management and key rotation.
    - Audit logging and compliance controls.

18. **Q: Multi-tenant isolation options?**
    **How to answer:**
    - Shared schema with tenant_id (low cost, careful auth).
    - Schema-per-tenant.
    - DB-per-tenant (best isolation, higher cost/ops).

## I. Observability and SRE

19. **Q: Which metrics matter most?**
    **How to answer:**
    - Golden signals: latency, traffic, errors, saturation.

20. **Q: How do you define SLO?**
    **How to answer:**
    - Choose user-visible objective, e.g., 99.9% checkout success under 500ms.
    - Track SLI and error budget.

21. **Q: What should be in incident response?**
    **How to answer:**
    - Alerting, runbooks, on-call ownership, postmortem with action items.

## J. Architecture Trade-offs

22. **Q: How do you defend trade-offs in interview?**
    **How to answer:**
    - Tie every choice to requirement.
    - Give alternative and why rejected.
    - Mention cost, complexity, and team maturity.

23. **Q: Monolith vs microservices?**
    **How to answer:**
    - Start modular monolith for early speed.
    - Move to microservices when scale/team/domain complexity demands it.

24. **Q: Eventual consistency acceptable where?**
    **How to answer:**
    - Acceptable for feeds, analytics, non-critical counters.
    - Not acceptable for money movement, strict inventory, permissions.

## K. Popular Product Design Questions

25. **Q: Design URL shortener.**
   **Answer framework:** hash generation, collision handling, read-heavy caching, rate limiting, analytics pipeline.

26. **Q: Design chat system.**
   **Answer framework:** websocket/session mgmt, message ordering per conversation, delivery receipts, offline sync.

27. **Q: Design notification system.**
   **Answer framework:** channel abstraction (email/SMS/push), retries, template service, user preferences, DLQ.

28. **Q: Design payment platform.**
   **Answer framework:** ledger immutability, idempotent APIs, fraud checks, saga workflow, reconciliation.

29. **Q: Design video streaming.**
   **Answer framework:** transcoding pipeline, CDN delivery, metadata service, DRM, recommendation path.

30. **Q: Design ride-sharing matching.**
   **Answer framework:** geospatial indexing, dispatch algorithm, dynamic pricing, trip state machine.

## L. Leadership / Staff+ Questions

31. **Q: How do you choose build vs buy?**
   **How to answer:**
   - Use differentiation + cost + compliance + time-to-market matrix.

32. **Q: How do you avoid over-engineering?**
   **How to answer:**
   - Phase architecture by milestones.
   - Start with MVP and measurable bottlenecks before adding complexity.

33. **Q: How do you align architecture across teams?**
   **How to answer:**
   - RFC process, architecture review board, standards, paved-road platforms.

34. **Q: How do you manage technical debt?**
   **How to answer:**
   - Debt register, impact-based prioritization, debt budget per quarter.

35. **Q: How do you reduce cloud cost in large systems?**
   **How to answer:**
   - Rightsizing, autoscaling, tiered storage, spot usage where safe, query optimization, egress reduction.

## M. Common Mistakes in Interview

- Jumping to tools before requirements.
- No capacity estimate.
- Ignoring failure modes.
- Ignoring security/compliance.
- No trade-off discussion.
- No phased delivery plan.

## N. Universal 5-Minute Answer Script

1. Clarify requirements and constraints.
2. High-level architecture blocks.
3. Data model and key APIs.
4. Scale strategy (cache, partitioning, async).
5. Reliability and security.
6. Monitoring and operational plan.
7. Trade-offs and future improvements.

## O. 60-Second Elevator Answer (Reusable)

"I start by clarifying functional scope and SLOs, then design a baseline architecture with clear service boundaries and data ownership. I estimate traffic and storage to justify partitioning, caching, and asynchronous processing. I add resilience patterns, security controls, and observability to make it production-ready. Finally, I present trade-offs and a phased rollout so the solution is practical for business and engineering."