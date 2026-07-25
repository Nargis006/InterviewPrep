# Observability, Resilience, Performance - Detailed Study

## 1. Three production pillars

1. Observability: detect and explain issues
2. Resilience: survive dependency failures
3. Performance: meet latency and throughput SLOs

## 2. Observability stack

- Metrics: trend and alerts
- Logs: context and forensic evidence
- Traces: end-to-end request path

## 3. Resilience patterns

1. Timeout
2. Retry with backoff and jitter
3. Circuit breaker
4. Bulkhead isolation
5. Fallback and graceful degradation

## 4. Example retry policy (concept)

```csharp
services.AddHttpClient("payment")
    .AddStandardResilienceHandler();
```

## 5. Scenarios

### Scenario A: downstream payment latency spike

- Short timeout + bounded retries
- Open circuit if failure threshold crossed
- Queue payment request for retry workflow

### Scenario B: sudden traffic burst

- Rate limiting and load shedding
- Autoscaling with queue depth signals

## 6. Edge cases

1. Retry storm during outage
2. No correlation IDs across services
3. High-cardinality labels causing metrics cost explosion
4. Logging too verbose in hot path increases latency

## 7. Interview questions

1. How do you define SLO for critical API?
2. How to debug p95 latency regression?
3. Why retries can worsen outages?
4. What are golden signals?
5. How to reduce alert fatigue?

## 8. Practice tasks

1. Add OpenTelemetry tracing to API and worker.
2. Add retry + timeout policy to one dependency.
3. Build one SLO dashboard and two actionable alerts.
