# Observability, Resilience, and Performance for .NET Services

## 1. Production-quality pillars

- Observability: logs, metrics, traces
- Resilience: retry, timeout, circuit breaker, fallback
- Performance: profiling, load tests, bottleneck tuning

## 2. Observability flow

```mermaid
flowchart LR
    API[API Service] --> OTEL[OpenTelemetry]
    OTEL --> LOG[Logs Backend]
    OTEL --> MET[Metrics Backend]
    OTEL --> TRC[Tracing Backend]
    MET --> SLO[SLO Dashboard]
```

## 3. .NET resilience snippet

```csharp
services.AddHttpClient("inventory")
    .AddStandardResilienceHandler();
```

## 4. Key metrics to track

1. Request rate
2. Error rate
3. p95 latency
4. CPU and memory saturation
5. Dependency error rate

## 5. Real-world use case

High-traffic checkout API:

- Add caching for read paths
- Add bounded retries on dependency calls
- Add queue for non-critical side effects
- Track SLO and error budget

## 6. Interview questions

1. How do you debug latency spikes?
2. Why retry can make outage worse?
3. What is a good SLO for checkout?
4. How to correlate logs across services?
5. How to prove performance improvements?
