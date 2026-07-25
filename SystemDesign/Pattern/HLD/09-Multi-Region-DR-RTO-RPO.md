# Multi-Region Architecture, DR, RTO, and RPO

## 1. Why this is architect-level

Top-company interviews expect region failure thinking and recovery objectives.

## 2. Key Terms

- RTO: Recovery Time Objective (how fast service restores)
- RPO: Recovery Point Objective (how much data loss tolerated)

## 3. Deployment Patterns

- Active-passive: simpler, lower steady cost, slower failover.
- Active-active: lower latency and better availability, higher complexity.

## 4. Failover Design

```mermaid
flowchart LR
    U[Users] --> DNS[Global Traffic Manager]
    DNS --> R1[Region A Active]
    DNS --> R2[Region B Standby/Active]

    R1 --> DB1[(Primary Data)]
    R2 --> DB2[(Replica Data)]

    R1 -. async/sync replication .-> R2
```

## 5. DR Checklist

1. Defined RTO/RPO per service tier
2. Backup schedule and retention
3. Restore drills with proof
4. Runbook for regional failover
5. Data integrity checks post-failover

## 6. Interview Q&A

1. **Q: Active-active always better?**
   **Answer:** Not always. It improves availability/latency but increases consistency and operational complexity.

2. **Q: How often to test DR?**
   **Answer:** At least quarterly for critical services; include restore and failback validation.

3. **Q: What if data residency is strict?**
   **Answer:** Use region-scoped data domains and compliant replication policies.
