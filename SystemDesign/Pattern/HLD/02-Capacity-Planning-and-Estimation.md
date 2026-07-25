# Capacity Planning and Estimation - Second Topic

You do not need exact numbers. You need **reasonable assumptions and clear math**.

## 1. Why this matters

Interviewers use this to test whether your design is realistic at scale.

## 2. Estimation Workflow

1. Estimate user base and peak concurrency.
2. Convert to QPS for read and write paths.
3. Estimate payload sizes and bandwidth.
4. Estimate storage growth.
5. Add headroom (30% to 50%).

## 3. Quick Formulas

- QPS = requests per day / 86400
- Peak QPS = average QPS x peak factor
- Daily storage = writes/day x average record size

## 4. Worked Example - URL Shortener

Assumptions:

- 20M DAU
- 5 writes/user/month
- 40 reads/write
- Peak factor 5x

Write estimate:

- Writes/day = 20M x 5 / 30 = 3.33M
- Avg write QPS = 3.33M / 86400 = ~39
- Peak write QPS = ~195

Read estimate:

- Reads/day = 3.33M x 40 = 133.2M
- Avg read QPS = 1541
- Peak read QPS = 7705

Storage estimate:

- Assume each record 500 bytes including metadata + index overhead
- Daily = 3.33M x 500 bytes = 1.665 GB/day
- Yearly raw = 608 GB/year (before replication)

If replication factor = 3:

- Effective yearly storage ~1.8 TB + index overhead

## 5. Capacity Diagram

```mermaid
flowchart TD
    U[User Assumptions] --> Q[QPS Estimates]
    Q --> B[Bandwidth Estimates]
    Q --> S[Storage Growth]
    S --> R[Replication Impact]
    R --> C[Infra Capacity Plan]
```

## 6. .NET Snippet - Request Throughput Load Test Starter

```csharp
using System.Diagnostics;
using System.Net.Http.Json;

var http = new HttpClient { BaseAddress = new Uri("https://localhost:5001") };
int totalRequests = 5000;
int concurrency = 100;

var sw = Stopwatch.StartNew();
var tasks = new List<Task<HttpResponseMessage>>();

for (int i = 0; i < totalRequests; i++)
{
    tasks.Add(http.GetAsync("/health"));

    if (tasks.Count >= concurrency)
    {
        await Task.WhenAll(tasks);
        tasks.Clear();
    }
}

await Task.WhenAll(tasks);
sw.Stop();

Console.WriteLine($"Completed {totalRequests} requests in {sw.ElapsedMilliseconds} ms");
Console.WriteLine($"Approx RPS: {totalRequests / sw.Elapsed.TotalSeconds:F2}");
```

## 7. Capacity Decisions You Should Defend

- When to add cache
- When to add read replicas
- When to shard
- When to move heavy work async

## 8. Cost-Aware Thinking

Always mention:

- Hot path on fast storage/cache
- Cold path on cheap archival storage
- Autoscaling for burst traffic
- Right-size instances after profiling

## 9. Common Mistakes

- No peak factor assumption.
- Ignoring replication overhead.
- No bandwidth estimate.
- No growth planning.

## 10. Interview Q&A

1. **Q: What if estimates are wrong?**
   **Answer:** Build elastic architecture with autoscaling and progressive load testing.

2. **Q: What number matters most?**
   **Answer:** Peak write/read QPS and p95 latency budget, because they drive topology decisions.

3. **Q: Do I need perfect math?**
   **Answer:** No. Consistent assumptions and correct order-of-magnitude is enough.

## 11. Practice Task

For any product, estimate:

1. Peak read QPS
2. Peak write QPS
3. Daily storage
4. One-year storage with replication
5. Cost-sensitive optimization options
