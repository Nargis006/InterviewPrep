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

1. **Consistency vs availability**
    - Consistency means users see the latest correct data.
    - Availability means the system keeps responding even when something is wrong.
    - In a network split, you usually cannot fully maximize both, so you must choose which one matters more for that feature.
    - Real-world example: payment systems prefer consistency because you must not charge twice or show the wrong balance. Product catalog browsing prefers availability because showing an older price or stock value is usually better than the page failing completely.

2. **Latency vs durability**
    - Low latency means the user gets a fast response.
    - Durability means the data is safely stored and won’t be lost.
    - Making data safer often adds extra writes or confirmations, which can make the request slower.
    - Real-world example: chat message apps often return quickly after storing locally and then sync to replicas, while bank transactions wait for durable commit before success.

3. **Throughput vs ordering guarantees**
    - Throughput means how many requests/messages the system can process.
    - Ordering guarantees mean events are processed in a strict sequence.
    - Strict ordering usually reduces parallelism, so you may process fewer requests per second.
    - Real-world example: comment feeds can process many posts in parallel and show approximate order, but payment ledger events often need strict ordering per account to avoid inconsistent balances.

4. **Isolation vs operational complexity**
    - Isolation means one service or failure should not easily affect others.
    - Better isolation often requires more infrastructure, more boundaries, and more monitoring.
    - Strong isolation improves safety but makes the system harder to build and operate.
    - Real-world example: splitting order, payment, and notification into separate services improves blast-radius control, but you now need service discovery, messaging, tracing, and retries.

5. **Performance vs cost**
    - Performance means the system is fast and handles load well.
    - Better performance often requires more CPU, memory, replicas, cache, or premium services.
    - You must decide how much cost is worth the improvement.
    - Real-world example: putting Redis in front of a read-heavy profile service improves speed, but adds another managed component and cost; using a larger database tier can also improve speed but may be more expensive than caching.

## 5. Are Data Partitioning, Replication, and Caching Part of Distributed Systems?

Yes. These are core building blocks of distributed systems.

- **Data partitioning** is how you split data across multiple nodes.
- **Replication models** are how you copy data across multiple nodes for resilience and scale.
- **Caching patterns** are how you store frequently used data closer to the user or application to reduce load and latency.

In simple terms:

- Partitioning helps you **spread the data**.
- Replication helps you **protect the data and serve it from more places**.
- Caching helps you **serve the data faster**.

You usually use all three together in a distributed system.

## 5. Data Partitioning

Data partitioning means splitting one large dataset into smaller pieces and storing them on different machines.

### Why it is used

- To scale beyond one database/server.
- To reduce hot spots and improve throughput.
- To store more data than a single machine can hold.
- To keep data closer to the region or tenant that uses it.

### Main partitioning styles

1. **Hash-based partitioning**
    - Example: `userId % 4` decides which shard stores the record.
    - Good for even spread.
    - Weak for range queries because data is not naturally ordered.

2. **Range-based partitioning**
    - Example: customers `A-F` in one shard, `G-L` in another.
    - Good for range queries and ordered scans.
    - Can create hot spots if one range gets much more traffic.

3. **Tenant-based partitioning**
    - Example: each enterprise customer gets its own partition.
    - Good for isolation and compliance.
    - Useful in multi-tenant SaaS systems.

4. **Geo-based partitioning**
    - Example: India users in one region, Europe users in another.
    - Good for latency and data residency.

### Real-world example

- In an e-commerce platform, orders can be partitioned by `customerId` or `orderId` so writes and reads are spread across shards.
- In a SaaS CRM, data may be partitioned by tenant so one customer cannot affect another customer's performance.

### Edge cases

- Bad partition key causes hot shard.
- Rebalancing data between shards is expensive.
- Cross-shard queries become harder and slower.
- Distributed transactions across shards increase complexity.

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

Replication means storing the same data on more than one node.

### Why it is used

- To survive node failure.
- To improve read performance.
- To support geo availability.
- To reduce downtime during maintenance/failover.

### Main replication styles

1. **Leader-follower replication**
   - One leader accepts writes.
   - Followers copy the leader's data.
   - Good when you want simple write ordering.
   - Read replicas can help scale reads.

   Real-world use:
   - Common in SQL databases and systems where write correctness is more important than accepting writes everywhere.

2. **Multi-leader replication**
   - More than one node can accept writes.
   - Useful for multi-region write availability.
   - Needs conflict resolution because two leaders may receive different writes.

   Real-world use:
   - Applications with users in multiple regions that cannot wait on one central write region.

3. **Leaderless quorum replication**
   - No single leader.
   - Client writes to multiple replicas and waits for enough acknowledgments.
   - High availability but conflicts are more common.

   Real-world use:
   - Systems inspired by Dynamo/Cassandra-style architecture.

### Read and write behavior examples

- **Leader-follower**: write goes to leader, read can come from follower if slightly stale data is acceptable.
- **Multi-leader**: write can happen in multiple regions, then replicas reconcile later.
- **Leaderless quorum**: write succeeds once enough replicas acknowledge, even if some replicas are temporarily down.

### Edge cases

- Replica lag causes stale reads.
- Failover can promote a stale replica if not carefully controlled.
- Conflicting writes need merge logic.
- More replicas improve durability but increase cost and sync overhead.

## 7. Caching Patterns

Caching means keeping a copy of data in a faster storage layer so the system does not hit the main database every time.

### Why it is used

- To reduce latency.
- To reduce load on the database.
- To absorb traffic spikes.
- To improve user experience.

### Main caching patterns

1. **Cache-aside**
   - App checks cache first.
   - If data is missing, app loads from DB and stores it in cache.
   - Most common pattern.

2. **Read-through**
   - App reads from cache, and cache service loads from DB if needed.
   - Keeps app simpler.

3. **Write-through**
   - App writes to cache and DB at the same time.
   - Safer for consistency but slower than pure cache writes.

4. **Write-behind**
   - App writes to cache first.
   - Cache later writes to DB asynchronously.
   - Fast, but riskier if cache fails before flush.

### Real-world example

- In social apps, user profile or feed data is cached because it is read many times.
- In e-commerce, product catalog, pricing, and availability are often cached to reduce DB load.

### Edge cases

- Cache invalidation is hard.
- Cache stampede can overwhelm DB if many requests miss at once.
- Stale cache may show outdated data.
- Distributed cache failures need fallback behavior.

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