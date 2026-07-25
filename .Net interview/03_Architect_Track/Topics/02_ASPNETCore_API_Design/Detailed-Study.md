# ASP.NET Core API Design - Detailed Study

## 1. Objective

Design APIs that are:

- Stable and easy to consume
- Secure by default
- Observable and resilient
- Versioned for backward compatibility

## 2. Request lifecycle

```mermaid
flowchart LR
    Req[Request] --> AuthN[Authentication]
    AuthN --> AuthZ[Authorization]
    AuthZ --> Validation[Validation]
    Validation --> Handler[Endpoint Handler]
    Handler --> Data[Data Layer]
    Data --> Resp[Response + ProblemDetails]
```

## 3. API design principles

1. Resource-oriented URLs
2. Idempotent semantics for retries
3. Consistent error contracts (`ProblemDetails`)
4. Pagination and filtering standards
5. Versioning strategy (`/v1`, headers, or query)

## 4. Example: consistent exception handling

```csharp
app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.StatusCode = 500;
        context.Response.ContentType = "application/problem+json";
        await context.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Title = "Unexpected error",
            Status = 500,
            Detail = "An internal error occurred"
        });
    });
});
```

## 5. Scenarios

### Scenario A: Partner API evolution

- Keep v1 stable for existing clients.
- Introduce v2 with additive changes and sunset timeline.

### Scenario B: Retry-safe create order API

- Accept idempotency key header.
- Return same response for duplicate requests.

## 6. Edge cases

1. Missing correlation IDs across distributed calls
2. Overly generic DTOs causing contract drift
3. Breaking client behavior with silent field changes
4. Validation only in UI and missing server checks

## 7. Interview questions

1. How do you design backward-compatible APIs?
2. Where to place business validation?
3. How do you ensure idempotency for POST operations?
4. What belongs in middleware vs handler?
5. How do you standardize error responses?

## 8. Practice tasks

1. Add middleware for correlation ID.
2. Add versioned endpoint set (`v1`, `v2`).
3. Add standardized error contract across APIs.
