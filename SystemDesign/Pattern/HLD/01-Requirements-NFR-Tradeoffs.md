# Requirements, NFR, and Trade-offs - First Topic for HLD

This is the most important first topic. Most candidates fail HLD interviews by skipping this.

## 1. Why this comes first

Architecture quality is determined by requirements. If requirements are wrong, design correctness does not matter.

## 2. Requirement Types

## Functional Requirements (FR)

- What users can do.
- Example: "User can place an order and track status."

## Non-Functional Requirements (NFR)

- How well system should do it.
- Example: p95 latency under 300 ms, 99.95% availability.

## Constraints

- Budget, timeline, compliance, tech stack, team capability.

## 3. Clarification Checklist You Should Ask In Interview

1. Who are users and primary use cases?
2. What scale are we targeting (DAU/QPS/data growth)?
3. Latency and availability targets?
4. Consistency requirements by endpoint?
5. Security/compliance requirements (PII, GDPR, PCI)?
6. Cost constraints?
7. MVP scope vs future scope?

## 4. NFR Template

Use this exact template in interviews.

- Availability: `99.9%` for browsing, `99.99%` for checkout.
- Latency: `p95 < 200 ms` for reads, `p95 < 500 ms` for writes.
- Durability: no confirmed order loss.
- Consistency: strong for payment/order status transitions; eventual for analytics.
- Scalability: support 10x seasonal spike.
- Security: TLS everywhere, least privilege IAM, encryption at rest.
- Observability: end-to-end tracing and service-level SLO dashboards.

## 5. Trade-off Framework (Use This Language)

When interviewer asks "why this design":

1. State requirement impacted.
2. State option selected.
3. State trade-off accepted.
4. State mitigation.

Example:

"I choose asynchronous order confirmation to improve availability and absorb spikes. Trade-off is eventual consistency in status updates, mitigated using idempotent consumers and customer-visible state transitions."

## 6. Requirement to Architecture Mapping

```mermaid
flowchart LR
    R[Requirements + NFR] --> A[Architecture Choices]
    A --> B[Data Model]
    A --> C[Communication Pattern]
    A --> D[Reliability Controls]
    A --> E[Security Controls]
    A --> F[Observability]
```

## 7. Example - Food Delivery Platform

Requirements:

- Place order, assign driver, live tracking, payments.
- Peak 50k requests/min.
- Delivery status must be near real-time.

Architecture mapping:

- Driver location: event streaming and geospatial index.
- Order transitions: state machine + idempotent updates.
- Payments: CP-oriented workflow with retries and reconciliation.

## 8. Common Mistakes

- Starting with tech stack before requirements.
- Not separating must-have and nice-to-have scope.
- No explicit NFR numbers.
- Ignoring compliance/security.

## 9. Interview Q&A

1. **Q: What if requirements are ambiguous?**
   **Answer:** State assumptions explicitly and proceed with a phased design.

2. **Q: How do you handle conflicting NFRs?**
   **Answer:** Prioritize business-critical NFRs and explain trade-off with mitigation.

3. **Q: Why quantify NFR?**
   **Answer:** Because architecture decisions cannot be evaluated without measurable goals.

## 10. Practice Exercise

Pick one product (chat, payments, or ecommerce) and write:

1. 5 FRs
2. 7 NFRs with numbers
3. 4 constraints
4. 3 trade-offs

Do this before drawing architecture.
