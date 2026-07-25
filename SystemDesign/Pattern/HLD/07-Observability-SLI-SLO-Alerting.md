# Observability, SLI/SLO, and Alerting

## 1. Observability stack

- Metrics for trends and SLO tracking
- Logs for event context
- Traces for request journey across services

## 2. Golden Signals

1. Latency
2. Traffic
3. Errors
4. Saturation

## 3. SLI/SLO Basics

- SLI: measured indicator (example: successful checkout ratio)
- SLO: target objective (example: 99.9% monthly success)

## 4. Trace Correlation

Every request should carry correlation ID / traceparent across calls and events.

## 5. Alerting Principles

- Alert on user-impacting symptoms, not noise.
- Use multi-window burn-rate for error budget.
- Attach runbook links to every pager alert.

## 6. Interview Q&A

1. **Q: What does production-ready mean?**
   **Answer:** Measurable SLOs, dashboards, actionable alerts, and tested runbooks.

2. **Q: Logs or metrics first?**
   **Answer:** Metrics detect, traces localize, logs explain. You need all three.

3. **Q: How to reduce alert fatigue?**
   **Answer:** Tune thresholds to user impact and remove low-value noisy alerts.
