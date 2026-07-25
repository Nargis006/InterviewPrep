# Distributed Systems Fundamentals - Complete Interview Notes

## 1. What Is a Distributed System?

A distributed system is a set of independent nodes that collaborate to appear as one logical system.

Core goals:

- Scale throughput
- Improve fault tolerance
- Reduce latency via geo distribution

Core challenges:

- Partial failures
- Network latency and partitions
- Data consistency
- Coordination complexity

## 2. Fundamental Building Blocks

- Service decomposition (bounded contexts)
- Service discovery
- Load balancing (L4/L7)
- Data partitioning and replication
- Messaging (queue/stream)
- Observability stack
- Deployment orchestration (Kubernetes, service mesh)

## 3. Canonical Architecture

```mermaid
flowchart TB
    U[Users] --> CDN[CDN]
    CDN --> G[API Gateway]
    G --> S1[Service A]
    G --> S2[Service B]
    G --> S3[Service C]

    S1 --> C[(Cache)]
    S1 --> D1[(DB A)]
    S2 --> D2[(DB B)]
    S3 --> MQ[(Message Broker)]
    MQ --> W[Workers]

    S1 --> OBS[Metrics/Logs/Tracing]
    S2 --> OBS
    S3 --> OBS
    W --> OBS
```

## 4. Core Trade-offs You Must Explain

1. Consistency vs availability
2. Latency vs durability
3. Throughput vs ordering guarantees
4. Isolation vs operational complexity
5. Performance vs cost

## 5. Data Partitioning

## Horizontal partitioning (sharding)

- Split dataset by key range/hash/tenant.
- Increases write and storage scale.

Common strategies:

- Hash-based sharding: balanced distribution.
- Range-based sharding: good for range queries, may create hotspots.
- Geo/tenant sharding: data locality and compliance support.

## Rebalancing concern

Use consistent hashing to reduce data movement.

## 6. Replication Models

- Leader-follower
- Multi-leader
- Leaderless quorum

### Leader-follower

- Strong write ordering.
- Read replicas can scale reads.
- Failover complexity.

### Leaderless (Dynamo style)

- High availability.
- Conflict resolution required.

## 7. Caching Patterns

- Cache-aside
- Read-through
- Write-through
- Write-behind

Example cache-aside flow:

```mermaid
sequenceDiagram
    participant Client
    participant App
    participant Cache
    participant DB

    Client->>App: GET profile
    App->>Cache: read(profile:123)
    alt cache hit
        Cache-->>App: value
    else miss
        App->>DB: SELECT profile
        DB-->>App: row
        App->>Cache: set(profile:123)
    end
    App-->>Client: response
```

## 8. Reliability Patterns

- Timeout per network call
- Retry with exponential backoff + jitter
- Circuit breaker
- Bulkhead isolation
- Rate limiting and load shedding

C# retry policy (Polly):

```csharp
var retryPolicy = Policy
    .Handle<HttpRequestException>()
    .Or<TimeoutRejectedException>()
    .WaitAndRetryAsync(
        retryCount: 3,
        sleepDurationProvider: attempt => TimeSpan.FromMilliseconds(100 * Math.Pow(2, attempt))
    );

await retryPolicy.ExecuteAsync(() => httpClient.GetAsync("/inventory"));
```

## 9. Idempotency and Exactly-Once Business Effect

Exactly-once delivery is hard in distributed systems.

Practical goal:

- At-least-once messaging + idempotent consumers = exactly-once business effect.

Idempotency key table sample:

```sql
CREATE TABLE idempotency_keys (
  key_id NVARCHAR(100) PRIMARY KEY,
  response_payload NVARCHAR(MAX) NOT NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
```

## 10. Distributed Coordination

When coordination is needed:

- Leader election
- Distributed locks
- Config management

Tools:

- etcd / ZooKeeper / Consul

Caution:

- Prefer reducing coordination needs by design.

## 11. Event-Driven Systems

Queue use cases:

- Background jobs
- Decoupling burst traffic

Stream use cases:

- Real-time analytics
- Event sourcing
- Audit logs

Interview tip:

- Clarify ordering requirements by key (global ordering is expensive).

## 12. Geo-Distributed Design

- Active-passive: simpler failover.
- Active-active: low latency globally but conflict complexity.

Must discuss:

- Data residency/compliance
- DNS and traffic steering
- Region failover RTO/RPO

## 13. Security Baseline for Distributed Systems

- mTLS between services
- OAuth2/OIDC for user auth
- RBAC/ABAC for service authorization
- Secret management (Vault/Key Vault)
- Audit trails and immutable logs

## 14. Capacity Planning Basics

Example estimate approach:

1. DAU and peak QPS
2. Request/response size
3. Read/write ratio
4. Storage growth per day
5. Retention policy

Always include headroom (usually 30-50%).

## 15. Real-World Example: Ride-Hailing Backend

Services:

- Rider API, Driver API, Matching, Pricing, Trips, Payments, Notifications

Key design choices:

- Geospatial index for nearby driver lookup
- Event bus for trip status updates
- Idempotent trip state transitions
- CQRS read model for low-latency rider app updates

## 16. Common Interview Questions and How To Answer

1. **Q: How do you handle partial failure?**
   **Answer:** Timeouts, bounded retries, circuit breaker, fallback paths, and clear error budgets.

2. **Q: How would you scale writes?**
   **Answer:** Partition by key, async pipelines, batch writes, and reduce cross-shard transactions.

3. **Q: How do you ensure data consistency in microservices?**
   **Answer:** Local ACID per service, eventual consistency across services via saga/outbox and reconciliation.

4. **Q: How do you reduce latency globally?**
   **Answer:** CDN + geo-routing + regional replicas with careful consistency policies.

5. **Q: What are your first production readiness checks?**
   **Answer:** SLO definition, autoscaling thresholds, runbooks, chaos testing, and backup/restore validation.

## 17. Beginner -> Advanced Learning Path

1. Learn networking basics: DNS, TCP, HTTP/gRPC.
2. Learn replication, sharding, cache fundamentals.
3. Build event-driven services with idempotency.
4. Learn resilience engineering and SRE practices.
5. Design multi-region architectures with compliance and cost controls.

## 18. 30-Second Interview Summary

"Distributed systems achieve scale and resilience by splitting work across nodes, but this introduces consistency and coordination trade-offs. My architecture approach is: define requirements and SLOs, partition and replicate data appropriately, use asynchronous messaging with idempotency, enforce resilience patterns, and validate with observability plus chaos and failover drills."