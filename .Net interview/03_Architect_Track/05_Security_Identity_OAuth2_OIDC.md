# Security, Identity, OAuth2/OIDC for .NET Architects

## 1. Security architecture baseline

1. Authentication via OIDC
2. Authorization via RBAC/ABAC policies
3. Token validation and key rotation
4. Secret management with managed identity
5. Audit logging and tamper awareness

## 2. Auth flow

```mermaid
sequenceDiagram
    participant User
    participant Client
    participant IdP
    participant API

    User->>Client: Sign in
    Client->>IdP: OIDC auth code flow
    IdP-->>Client: Access token
    Client->>API: Bearer token
    API->>API: Validate signature, issuer, audience, scopes
    API-->>Client: Authorized response
```

## 3. .NET policy example

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("Orders.Write", policy =>
        policy.RequireClaim("scope", "orders.write"));
});
```

## 4. Real-world use case

B2B SaaS multi-tenant API:

- Tenant ID in token claims
- Tenant-aware authorization policies
- Data-level tenant filters in repositories

## 5. Interview questions

1. OAuth2 vs OIDC difference?
2. JWT pitfalls in distributed systems?
3. How to do service-to-service auth?
4. How to rotate secrets safely?
5. How to enforce tenant isolation?
