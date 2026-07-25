# Caching Patterns and Trade-offs - Before CAP/SAGA Depth

## 1. Why caching is a core HLD skill

Most systems are read-heavy. Caching is often the fastest and cheapest performance lever.

## 2. Cache Layers

1. Browser/client cache
2. CDN edge cache
3. API gateway cache
4. Service-level Redis/memory cache
5. Database page/query cache

## 3. Common Patterns

- Cache-aside (most common)
- Read-through
- Write-through
- Write-behind

## 4. Cache-Aside Flow

```mermaid
sequenceDiagram
    participant Client
    participant App
    participant Cache
    participant DB

    Client->>App: GET /product/101
    App->>Cache: GET product:101
    alt hit
        Cache-->>App: value
    else miss
        App->>DB: SELECT product
        DB-->>App: row
        App->>Cache: SET product:101 TTL=300
    end
    App-->>Client: response
```

## 5. Invalidation Strategies

- Time-based TTL
- Event-driven invalidation
- Write-through coherence

Rule: invalidation must align with business correctness.

## 6. Stampede Protection

- Request coalescing
- Mutex lock per key
- Stale-while-revalidate
- TTL jitter

## 7. .NET Snippet - Cache-Aside with fallback

```csharp
public async Task<ProductDto?> GetProductAsync(string productId, CancellationToken ct)
{
    string key = $"product:{productId}";
    var cached = await _cache.GetStringAsync(key, ct);
    if (!string.IsNullOrWhiteSpace(cached))
        return JsonSerializer.Deserialize<ProductDto>(cached);

    var product = await _repository.GetByIdAsync(productId, ct);
    if (product is null) return null;

    var serialized = JsonSerializer.Serialize(product);
    await _cache.SetStringAsync(
        key,
        serialized,
        new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5) },
        ct);

    return product;
}
```

## 8. Interview Q&A

1. **Q: Why not cache everything forever?**
   **Answer:** Stale critical data can break business invariants; freshness and correctness constraints must drive TTL.

2. **Q: How to prevent cache stampede?**
   **Answer:** Coalescing, lock per key, stale serve, and jitter on expiry.

3. **Q: Redis down - what now?**
   **Answer:** Fallback to DB with rate limiting and degraded mode while protecting core paths.
