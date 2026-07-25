# Reliability and Resilience Patterns

## 1. Reliability goals

- Keep core functions available during partial failure.
- Fail fast and recover quickly.

## 2. Core Patterns

1. Timeout everywhere
2. Retry for transient errors
3. Circuit breaker
4. Bulkhead isolation
5. Fallback and graceful degradation
6. Rate limiting and load shedding

## 3. Failure Handling Flow

```mermaid
flowchart LR
    Req[Request] --> T[Timeout guard]
    T --> R[Retry policy]
    R --> C[Circuit breaker]
    C -->|Open| F[Fallback response]
    C -->|Closed| D[Dependency call]
```

## 4. .NET Snippet - Resilience pipeline concept

```csharp
var policy = Policy.WrapAsync(
    Policy.TimeoutAsync<HttpResponseMessage>(TimeSpan.FromSeconds(2)),
    Policy
        .Handle<HttpRequestException>()
        .WaitAndRetryAsync(3, i => TimeSpan.FromMilliseconds(100 * Math.Pow(2, i))),
    Policy
        .Handle<HttpRequestException>()
        .CircuitBreakerAsync(5, TimeSpan.FromSeconds(30))
);

var result = await policy.ExecuteAsync(() => httpClient.GetAsync("/dependency"));
```

## 5. Reliability Design Rules

- Keep retries bounded.
- Never retry non-idempotent writes blindly.
- Protect downstream with concurrency limits.
- Separate critical and non-critical dependencies.

## 6. Interview Q&A

1. **Q: Why retries can be harmful?**
   **Answer:** Retry storms amplify outages if no backoff, jitter, and limits exist.

2. **Q: What is graceful degradation?**
   **Answer:** Preserve core experience while disabling optional features.

3. **Q: How to validate resilience?**
   **Answer:** Chaos tests, failure injection, and game days with runbooks.
