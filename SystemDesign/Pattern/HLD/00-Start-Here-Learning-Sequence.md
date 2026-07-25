# Start Here - Correct System Design Learning Sequence (Beginner Senior Developer -> Architect)

Short answer to your question: **SAGA is not the first topic**. It should come after foundations like requirements, estimation, distributed basics, consistency, and messaging.

Use this exact sequence one by one.

## Learning Order (Do Not Skip)

1. Requirements, constraints, and NFR thinking
   - File: `01-Requirements-NFR-Tradeoffs.md`
   - Goal: Learn how to frame architecture problems correctly.

2. Capacity planning and estimation
   - File: `02-Capacity-Planning-and-Estimation.md`
   - Goal: Learn how to justify scale decisions with numbers.

3. Distributed systems fundamentals
   - File: `Distributed-Systems-Fundamentals.md`
   - Goal: Understand replication, partitioning, latency, and failure basics.

4. Data modeling and storage selection
   - File: `03-Data-Modeling-SQL-vs-NoSQL.md`
   - Goal: Pick SQL/NoSQL and schema strategy based on access patterns.

5. Caching and performance patterns
   - File: `04-Caching-Patterns-and-Tradeoffs.md`
   - Goal: Design cache layers and invalidation safely.

6. CAP theorem and consistency models
   - File: `CAP-Theorem.md`
   - Goal: Decide CP vs AP choices under partition.

7. Messaging, events, and idempotency
   - File: `05-Messaging-Events-Idempotency-Outbox.md`
   - Goal: Build reliable async processing.

8. Saga pattern (distributed transactions)
   - File: `Saga-Pattern.md`
   - Goal: Handle multi-service business transactions.

9. Reliability and resilience patterns
   - File: `06-Reliability-Resilience-Patterns.md`
   - Goal: Keep system healthy under partial failures.

10. Strangler migration pattern
   - File: `Strangler-Fig-Pattern.md`
   - Goal: Migrate legacy safely without big-bang rewrite.

11. Observability and SLO architecture
   - File: `07-Observability-SLI-SLO-Alerting.md`
   - Goal: Prove production readiness and operability.

12. Security architecture for distributed systems
   - File: `08-Security-Architecture-Zero-Trust.md`
   - Goal: Build secure-by-design systems.

13. Multi-region and disaster recovery
   - File: `09-Multi-Region-DR-RTO-RPO.md`
   - Goal: Design region failures and recovery strategy.

14. Interview drill and answer framing
   - File: `HLD-Interview-Questions-Answers.md`
   - Goal: Convert knowledge into strong interview communication.

## Why This Order Works

- It moves from **thinking** -> **numbers** -> **architecture primitives** -> **advanced patterns**.
- It prevents common beginner mistakes (jumping into Saga/CQRS too early).
- It maps to how interviewers evaluate architect candidates.

## 4-Week Starter Plan

### Week 1

- Day 1-2: Topic 1
- Day 3-4: Topic 2
- Day 5-6: Topic 3
- Day 7: Revision + mock explanation

### Week 2

- Day 1-2: Topic 4
- Day 3-4: Topic 5
- Day 5-6: Topic 6
- Day 7: Draw one architecture with trade-offs

### Week 3

- Day 1-2: Topic 7
- Day 3-4: Topic 8
- Day 5-6: Topic 9
- Day 7: Failure scenario walkthrough

### Week 4

- Day 1-2: Topic 10
- Day 3-4: Topic 11
- Day 5-6: Topic 12 and 13 overview
- Day 7: Full mock interview using Topic 14

## Completion Rule Per Topic

Do not move to next topic until you can:

1. Explain it in 2 minutes without notes.
2. Draw one diagram from memory.
3. Name at least 2 trade-offs.
4. Write one minimal implementation snippet.
5. Answer 5 interview questions from that topic.
