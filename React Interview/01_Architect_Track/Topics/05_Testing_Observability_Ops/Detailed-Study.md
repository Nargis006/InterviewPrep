# Testing, Observability, and Frontend Ops - Detailed Study

## 1. Testing strategy

1. Unit tests for utility and hook logic
2. Integration tests for component flows
3. E2E tests for critical business journeys

## 2. Observability strategy

- Error tracking with release tags
- Web vitals collection
- User journey and funnel metrics
- Correlation IDs from backend to frontend logs

## 3. Deployment and release safety

- Feature flags
- Progressive rollout
- Fast rollback
- Bundle budget checks in CI

## 4. Scenarios

### Scenario A: production bug after release

- Use release-tagged error tracking to isolate blast radius.
- Roll back feature flag instantly.

### Scenario B: performance regression unnoticed

- Add web vitals threshold alerts and CI performance budget gate.

## 5. Edge cases

1. Flaky E2E tests blocking release confidence
2. Missing source maps reducing debuggability
3. Error logs without user/action context
4. Over-instrumentation increasing bundle and runtime cost

## 6. Interview questions

1. What should be E2E tested vs integration tested?
2. How do you monitor frontend quality post-release?
3. How do feature flags reduce release risk?
4. How do you keep test suite fast and reliable?
5. What telemetry is essential for business-critical flows?

## 7. Practice tasks

1. Add E2E for checkout/login critical path.
2. Add frontend error telemetry with release version.
3. Set CI bundle size budget and fail on threshold breach.
