# CAP Theorem - Complete Interview Notes

## 1. What Is CAP Theorem?

CAP theorem states that in a distributed data system, during a network partition, you can guarantee only one of:

- **Consistency (C)**: Every read gets the latest write (or an error).
- **Availability (A)**: Every request receives a non-error response.
- **Partition Tolerance (P)**: System continues operating despite network splits.

Important interview framing:

- In real distributed systems, **P is mandatory** (network failures happen).
- So practical trade-off is usually **CP vs AP during partition**.

## Quick Jargon Primer (Read Before Going Deeper)

This section explains common terms used in this note in simple language.

- **Quorum**: Minimum number of replicas that must agree for a read/write to be accepted. Usually majority.
    - Simple example: 3 replicas, quorum is 2. If only 1 replica is reachable, operation may fail in CP mode.

- **Conflict Resolution**: Rules used to merge different values that were written on different nodes during partition.
    - Example: cart updated in two regions separately; after network heals, system merges cart items.

- **ACID (database transaction properties)**:
    - **Atomicity**: all steps happen or none.
    - **Consistency**: data stays valid according to rules/constraints.
    - **Isolation**: concurrent transactions do not corrupt each other.
    - **Durability**: once committed, data survives crashes.
    - Important: ACID consistency is not the same as CAP consistency.

- **CAP Consistency**: Every read sees the latest successful write (single-copy behavior).

- **Eventual Consistency**: Replicas may differ temporarily, but will converge when network stabilizes.

- **Anti-Entropy**: Background synchronization process that repairs replica differences.

- **Vector Clock / Version Vector**: Metadata used to understand order/causality of updates and detect conflicts.

- **CRDT**: Data structure designed so conflicting updates merge safely without losing correctness.

- **Idempotency**: Repeating same operation/event does not change final result after first successful apply.

- **Linearizable Read**: Strong read guarantee where read always reflects most recent completed write globally.

- **SLA**: Service Level Agreement, a reliability target commitment (for example, 99.9% uptime).

## 2. Precise Definitions (Interview-Friendly)

- **Consistency (CAP consistency)** is not the same as SQL ACID consistency.
- CAP consistency means **single-copy illusion**: all nodes appear to have same latest state.
- Availability means non-failing response, not necessarily correct/latest data.
- Partition tolerance means message loss/delay between nodes must not fully stop the system.

## 3. Mental Model

Imagine 2 replicas, `Node A` and `Node B`.

- Client writes `balance = 100` to `Node A`.
- Network partition happens.
- Client reads from `Node B`.

Choices:

- **CP**: `Node B` rejects read/write until synced. Correct but less available.
- **AP**: `Node B` serves stale or accepts divergent writes. Available but inconsistent temporarily.

## 4. Flow Diagram

```mermaid
flowchart LR
    C1[Client 1] --> A[Node A]
    C2[Client 2] --> B[Node B]
    A -. replication .- B

    subgraph Partition Event
        P[Network Partition]
    end

    P --> A
    P --> B

    A -->|CP choice| R1[Reject/Block conflicting ops]
    B -->|AP choice| R2[Serve stale/accept writes]
```

## 5. CP vs AP - Use Cases

## CP systems (prefer correctness)

Use when wrong data is unacceptable:

- Payments ledger
- Inventory reservation (overselling risk)
- Unique username/email constraints
- Auth/permission state

Examples in ecosystem:

- ZooKeeper / etcd (coordination)
- MongoDB with majority write + read concern majority (behavior closer to CP under partition)
- Spanner-like strongly consistent setups (with quorum)

## AP systems (prefer uptime)

Use when serving something is better than failing:

- Social feed timelines
- Product catalog browsing
- Likes/views counters
- Recommendation snapshots

Examples:

- Dynamo-style systems
- Cassandra with relaxed consistency settings
- DNS (eventually consistent updates)

## 6. CAP and Quorum

Given replication factor $N$:

- Write quorum: $W$
- Read quorum: $R$

If $R + W > N$, reads overlap writes and you can often get newer values.

But during hard partitions, quorum may be impossible in one partition, causing availability trade-offs.

## 7. Implementation Patterns

## 7.1 Quorum-based CP write path

```mermaid
sequenceDiagram
    participant Client
    participant Leader
    participant F1 as Follower-1
    participant F2 as Follower-2

    Client->>Leader: Write(X=42)
    Leader->>F1: Replicate log
    Leader->>F2: Replicate log
    F1-->>Leader: Ack
    F2-->>Leader: Ack
    Leader-->>Client: Success (majority committed)
```

If majority unavailable, leader rejects write (availability sacrificed for consistency).

## 7.2 AP write path with conflict resolution

```mermaid
sequenceDiagram
    participant Client
    participant NodeA
    participant NodeB

    Client->>NodeA: Write cart=[A]
    Client->>NodeB: Write cart=[B]
    Note over NodeA,NodeB: Partition: each side accepts writes
    NodeA-->>NodeB: Heal + anti-entropy sync
    NodeB-->>NodeA: Merge carts => [A,B]
```

## 8. Conflict Resolution Strategies

- Last-Write-Wins (simple, can lose updates)
- Version vectors / vector clocks
- CRDTs (safe merges by design)
- App-specific merge logic

Example app merge:

- Shopping cart: set union of item IDs
- Profile update: field-level merge
- Counter: PN-Counter CRDT

## 8.1 How To Prevent Lost Updates in AP Systems (Practical Playbook)

Lost update means one valid write is overwritten by another write and effectively disappears.
This is common in AP systems because multiple replicas accept writes during partition.

Use this stack together (not just one control):

1. Version every write.
2. Detect conflicts explicitly.
3. Merge by domain rule (not blind overwrite).
4. Make processing idempotent.
5. Reconcile periodically.

### Step 1: Version Every Write

Add one of:

- Integer version (`version = 17`)
- ETag (`W/"17"` style)
- Vector clock (for true concurrent updates across nodes)

If incoming write has stale version, reject with conflict response.

### Step 2: Use API Contracts That Detect Conflicts

Example REST contract using `ETag` + `If-Match`:

```http
GET /profiles/123
200 OK
ETag: "v42"

PUT /profiles/123
If-Match: "v42"
Content-Type: application/json

{ "displayName": "Nargis S" }
```

Server behavior:

- If current version is still `v42` -> apply update and move to `v43`.
- If current version changed (for example `v43`) -> return `409 Conflict` (or `412 Precondition Failed`), client must re-read and merge.

### Step 3: Enforce Conditional Update in Database

```sql
UPDATE profiles
SET display_name = @displayName,
    version = version + 1,
    updated_at = SYSUTCDATETIME()
WHERE profile_id = @profileId
  AND version = @expectedVersion;
```

If affected rows = 0, version check failed -> conflict path.

### Step 4: Merge Instead of Overwrite

Choose merge rules by business domain:

- Shopping cart: union item sets
- Profile: field-level merge (name from one update, phone from another)
- Money ledger: do not merge final balance; append debit/credit entries and recompute

Simple merge handler idea:

```csharp
public Profile Merge(Profile a, Profile b)
{
    return new Profile
    {
        DisplayName = !string.IsNullOrWhiteSpace(b.DisplayName) ? b.DisplayName : a.DisplayName,
        Phone = !string.IsNullOrWhiteSpace(b.Phone) ? b.Phone : a.Phone,
        Email = !string.IsNullOrWhiteSpace(b.Email) ? b.Email : a.Email
    };
}
```

### Step 5: Add Idempotency to Handle Retries/Redelivery

Store `message_id` or `idempotency_key` and skip duplicates.
This prevents retry storms from creating duplicate side effects.

### Step 6: Run Reconciliation Jobs

Periodic job should:

1. Compare replicas/checksum windows
2. Detect missing/divergent records
3. Re-apply merge policy
4. Write audit trail for repaired records

### Real Example: Preventing Lost Update in Cart

Partition window:

- Node A receives `add item A`
- Node B receives `add item B`

Bad strategy:

- Last-Write-Wins -> either A or B lost

Correct strategy:

- Represent cart as set
- Merge by union -> final cart `[A, B]`

### Common Mistakes

- Full-document overwrite without version check
- Using Last-Write-Wins on critical business entities
- No idempotency keys in event consumers
- No reconciliation or repair process

## 9. CAP in SQL and Microservices

Even with SQL DB:

- Multi-region replicas face CAP decisions on failover.
- Synchronous replication -> stronger consistency, higher latency.
- Asynchronous replication -> better availability/latency, possible stale reads.

In microservices:

- Each service DB can make different CAP trade-off.
- Payment service: CP-ish.
- Recommendation service: AP-ish.

## 10. Code Snippet - Quorum Write Logic (C# Pseudocode)

```csharp
public async Task<bool> WriteWithQuorumAsync(string key, string value)
{
    var replicas = _replicaClients; // N replicas
    int requiredAcks = (replicas.Count / 2) + 1; // majority

    var tasks = replicas.Select(r => r.TryWriteAsync(key, value)).ToList();
    int ackCount = 0;

    while (tasks.Count > 0)
    {
        var completed = await Task.WhenAny(tasks);
        tasks.Remove(completed);

        if (await completed)
        {
            ackCount++;
            if (ackCount >= requiredAcks)
            {
                return true;
            }
        }
    }

    // Not enough quorum => fail to preserve consistency
    return false;
}
```

Interview note:

- Mention idempotency key and retry behavior in client.
- Mention timeout budget and cancellation tokens.

## 11. Real-World Decision Framework

Ask:

1. What is blast radius of stale data?
2. Is user-facing latency strict?
3. Can we recover from conflicts later?
4. Do we need global uniqueness or linearizable reads?

If stale data causes legal/financial loss -> choose stronger consistency.
If user experience suffers more from errors/timeouts than stale data -> choose AP behavior.

## 12. Common Interview Traps

- Saying "CAP means choose only two always". Correct statement is "under partition, choose C or A".
- Mixing ACID consistency with CAP consistency.
- Ignoring partition tolerance in internet-scale systems.
- Not defining consistency level per endpoint.

## 13. Beginner -> Advanced Learning Path (CAP)

1. Understand replication and leader-follower basics.
2. Learn quorum math and failure scenarios.
3. Study eventual consistency and anti-entropy.
4. Learn CRDTs and conflict-free merge strategies.
5. Design per-service CAP trade-offs in a full architecture.

## 14. Interview Questions and How To Answer

1. **Q: Can we get CA in distributed systems?**
   **Answer:** Only if you ignore partitions (single node or perfect network assumption). In real distributed systems, partitions happen, so P is required.

2. **Q: Why would you choose AP for a product catalog?**
   **Answer:** Catalog reads must stay available during outages; stale prices can be corrected later with reconciliation, while downtime hurts revenue immediately.

3. **Q: How do you prevent lost updates in AP systems?**
    **Answer:** Use explicit write versioning (`ETag`/version/vector clock), reject stale writes, merge concurrent updates with domain rules, make consumers idempotent, and run reconciliation jobs to detect and repair drift.

4. **Q: Is Cassandra CP or AP?**
   **Answer:** It is tunable; often used with AP-style behavior, but consistency can be strengthened via quorum settings.

5. **Q: How do you combine CAP with SLA?**
   **Answer:** Map endpoint criticality: core money movement endpoints CP-oriented, peripheral read endpoints AP-oriented with clear stale-read policy.

## 15. 30-Second Interview Summary

"CAP theorem says during network partition, distributed systems trade consistency vs availability. Since partitions are inevitable, architecture must classify endpoints by correctness criticality. For financial invariants I choose CP with quorum/leader checks; for read-heavy user surfaces I choose AP with eventual consistency, conflict resolution, and reconciliation."