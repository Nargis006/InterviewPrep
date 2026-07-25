# Open Source Reference Study Plan (Reuse First, Then Build Your Own)

Your best approach is:

1. Read real production-style code.
2. Run it locally.
3. Trace one request end-to-end.
4. Rebuild a small version yourself.

Do not copy blindly. Use open source as architecture learning material.

## Recommended Repositories (Interview-Relevant)

## 1) dotnet/eShop

- Why: End-to-end .NET reference app with microservices, API patterns, eventing, identity, observability concepts.
- Learn from:
  - Service boundaries and app host composition
  - API + integration event interactions
  - Auth and service defaults patterns
- Suggested reading order:
  1. `README.md`
  2. `src/eShop.AppHost/Program.cs`
  3. `src/Ordering.API/Program.cs`
  4. `src/WebApp/Extensions/Extensions.cs`

## 2) MassTransit/Sample-Outbox

- Why: Practical outbox + saga state machine + message reliability in .NET.
- Learn from:
  - Transactional outbox implementation
  - Retry and inbox/outbox safety
  - Saga orchestration state transitions
- Suggested reading order:
  1. `README.md`
  2. `src/Sample.Api/Program.cs`
  3. `src/Sample.Components/RegistrationService.cs`
  4. `src/Sample.Components/StateMachines/RegistrationStateMachine.cs`

## 3) kgrzybek/modular-monolith-with-ddd

- Why: Great domain modeling and modular boundaries before microservices.
- Learn from:
  - Bounded context thinking
  - Domain events and value objects
  - Clean architecture and module isolation
- Suggested reading order:
  1. `README.md`
  2. `src/BuildingBlocks/Domain/Entity.cs`
  3. `src/BuildingBlocks/Domain/ValueObject.cs`

## 4) dapr/samples

- Why: Clear distributed patterns for pub/sub, workflow orchestration, and event-driven systems.
- Learn from:
  - Workflow-driven distributed steps
  - Pub/Sub routing and message contracts
  - Idempotency and event handling patterns
- Suggested reading order:
  1. `README.md`
  2. `workflow-orderprocessing-python/README.md`
  3. `outbox/order-notification/Program.cs`

## Best Reuse Approach (Very Important)

## Step A - Read to understand architecture

- Draw architecture from repo in your own words.
- Identify boundaries, DB per service, communication style.

## Step B - Run locally

- Start with default quick-start commands from repo.
- Validate happy path and one failure path.

## Step C - Trace request lifecycle

For one operation (example: create order), trace:

1. API entry point
2. Domain/service layer
3. DB write
4. Outbox/event publish
5. Consumer handling
6. Final state update

## Step D - Rebuild minimal version yourself

Build your own mini-project with:

- 2 services
- 1 message broker
- outbox pattern
- idempotent consumer
- one compensation flow

## Step E - Compare and improve

- Compare your code with reference repo.
- Note what you missed: retries, idempotency, observability, error handling.

## What Not To Do

- Do not start with very large codebase internals immediately.
- Do not memorize framework code without understanding flow.
- Do not skip writing your own implementation.

## Interview Positioning Line

"I used open source references to understand proven architecture decisions, then implemented a reduced version myself to internalize trade-offs and operational concerns like idempotency, retries, and observability."