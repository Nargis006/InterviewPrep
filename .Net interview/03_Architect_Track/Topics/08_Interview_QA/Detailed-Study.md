# .NET Architect Interview Question Bank - Detailed

Use this as your final prep and mock interview base.

## 1. Language/runtime questions

1. Explain GC generations and LOH.
2. How do you reduce allocation pressure?
3. Struct vs class trade-offs in high-performance systems.

## 2. API and service design questions

1. How do you design idempotent APIs?
2. How do you maintain backward compatibility?
3. What goes in middleware vs endpoint handlers?

## 3. Data and consistency questions

1. How do you choose SQL/NoSQL split?
2. How do you avoid N+1 and slow EF queries?
3. How do you design for eventual consistency?

## 4. Distributed reliability questions

1. Why outbox pattern?
2. How to handle duplicate events safely?
3. Saga orchestration trade-offs?

## 5. Security questions

1. OAuth2 vs OIDC in practical terms.
2. Token validation pitfalls.
3. Tenant isolation strategies.

## 6. Cloud and operations questions

1. AKS vs App Service decision framework.
2. DR strategy and RTO/RPO trade-offs.
3. SLO definition and alert strategy.

## 7. Behavioral architect-level questions

1. How do you avoid over-engineering?
2. How do you align multiple teams to one architecture?
3. How do you communicate trade-offs to product stakeholders?

## 8. Universal answer format

1. Clarify requirements and constraints.
2. Present 2 options.
3. Choose one with trade-offs.
4. Add failure modes and mitigation.
5. Add security/observability/cost implications.

## 9. Edge interview scenarios

1. Interviewer changes requirement mid-design.
2. Strong consistency demanded with global low latency.
3. Cost constraint introduced late.

Your response should show adaptable architecture thinking and phased execution.
