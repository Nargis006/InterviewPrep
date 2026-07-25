# Security and Identity for .NET Architects - Detailed Study

## 1. Security pillars

1. Authentication
2. Authorization
3. Encryption in transit and at rest
4. Secret management
5. Auditability and incident response

## 2. OAuth2/OIDC essentials

- OAuth2: authorization delegation
- OIDC: identity layer on top of OAuth2

## 3. Common enterprise flow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant IdP
    participant API

    User->>UI: Login
    UI->>IdP: Authorization code flow
    IdP-->>UI: Access token + ID token
    UI->>API: Bearer token
    API->>API: Validate issuer, audience, scope, expiry
    API-->>UI: Response
```

## 4. .NET policy authorization example

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("Inventory.Read", p =>
        p.RequireClaim("scope", "inventory.read"));
});
```

## 5. Scenarios

### Scenario A: multi-tenant SaaS

- Include tenant claim in token
- Enforce tenant checks in authorization + data filters

### Scenario B: machine-to-machine service calls

- Use managed identity or client credential flow
- Rotate secrets and certificates automatically

## 6. Edge cases

1. Token accepted with wrong audience
2. Clock skew causing intermittent auth failures
3. Over-permissive role mapping
4. Logging sensitive claims in plaintext

## 7. Interview questions

1. OAuth2 vs OIDC difference?
2. JWT validation checklist?
3. How to secure service-to-service APIs?
4. How to implement tenant isolation?
5. What should audit logs contain?

## 8. Practice tasks

1. Add policy-based authorization to two endpoints.
2. Add tenant-based authorization check.
3. Add secure logging filter to mask sensitive fields.
