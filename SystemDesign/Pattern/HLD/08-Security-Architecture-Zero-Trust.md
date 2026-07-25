# Security Architecture and Zero Trust

## 1. Security in HLD

Security is a first-class requirement, not a post-release patch.

## 2. Core Controls

1. Authentication (who are you)
2. Authorization (what can you do)
3. Encryption in transit (TLS/mTLS)
4. Encryption at rest
5. Secrets management
6. Audit logging

## 3. Zero Trust Principles

- Never trust network location.
- Verify identity for every call.
- Enforce least privilege.
- Assume breach and limit blast radius.

## 4. Service-to-Service Security Flow

```mermaid
sequenceDiagram
    participant API as API Service
    participant STS as Token Service
    participant INV as Inventory Service

    API->>STS: Request service token
    STS-->>API: Short-lived token
    API->>INV: Call with token + mTLS
    INV-->>API: Authorized response
```

## 5. Interview Q&A

1. **Q: How do you secure microservices?**
   **Answer:** mTLS, short-lived tokens, RBAC/ABAC policies, and centralized secret rotation.

2. **Q: What about tenant isolation?**
   **Answer:** Enforce tenant context at auth layer and in data access controls.

3. **Q: Minimum audit fields?**
   **Answer:** who, what, when, where, outcome, correlation ID.
