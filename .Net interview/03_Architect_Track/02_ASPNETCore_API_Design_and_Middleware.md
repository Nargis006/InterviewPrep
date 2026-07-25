# ASP.NET Core API Design and Middleware

## 1. Goals for architect-level APIs

- Clear contracts
- Predictable error handling
- Security by default
- Versioning and backward compatibility
- Observability and resilience hooks

## 2. Pipeline architecture

```mermaid
flowchart LR
    C[Client] --> M1[Authentication Middleware]
    M1 --> M2[Authorization Middleware]
    M2 --> M3[Correlation + Logging Middleware]
    M3 --> M4[Exception Handler]
    M4 --> EP[Endpoint Handler]
    EP --> DB[(Data Store)]
```

## 3. Key design areas

1. REST resource modeling and idempotent verbs
2. Validation strategy (input + business rules)
3. Error envelope and problem details
4. API versioning strategy
5. Pagination, filtering, sorting conventions

## 4. Middleware snippet (correlation id)

```csharp
app.Use(async (context, next) =>
{
    const string header = "x-correlation-id";
    if (!context.Request.Headers.TryGetValue(header, out var id))
    {
        id = Guid.NewGuid().ToString("N");
        context.Request.Headers[header] = id;
    }

    context.Response.Headers[header] = id;
    using (_logger.BeginScope(new Dictionary<string, object> { [header] = id.ToString() }))
    {
        await next();
    }
});
```

## 5. Real-world use case

Enterprise APIs with many consumers require strict versioning. Add `/v1` and `/v2` support with compatibility windows and deprecation policy.

## 6. Interview questions

1. API versioning approaches and trade-offs?
2. Where to put business validation?
3. How do you keep error responses consistent?
4. How to avoid tight coupling between API and EF entities?
5. How do you design idempotent create operations?
