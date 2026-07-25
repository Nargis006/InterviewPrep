# Cloud-Native .NET on Azure - Detailed Study

## 1. Objective

Run .NET systems on Azure with scalability, security, reliability, and cost control.

## 2. Core services and decisions

1. Compute: App Service vs AKS vs Container Apps
2. Data: Azure SQL vs Cosmos DB
3. Messaging: Service Bus vs Event Hubs
4. Security: Key Vault + Managed Identity
5. Edge/API: Front Door + APIM
6. Monitoring: App Insights + Azure Monitor

## 3. Reference architecture

```mermaid
flowchart TB
    U[Users] --> FD[Front Door]
    FD --> APIM[API Management]
    APIM --> API[.NET APIs]
    API --> SQL[(Azure SQL)]
    API --> REDIS[(Azure Redis)]
    API --> SB[(Service Bus)]
    SB --> WRK[Worker Service]
    API --> KV[Key Vault]
    API --> MON[App Insights]
    WRK --> MON
```

## 4. Deployment and operations

- Infrastructure as Code (`Bicep` or `Terraform`)
- CI/CD with environment promotion (`dev -> stage -> prod`)
- Blue/green or canary deployments
- DR drills and backup restoration tests

## 5. Scenarios

### Scenario A: global SaaS launch

- Multi-region read distribution
- Active-passive write path initially
- Failover playbook with RTO/RPO

### Scenario B: cost increase after scale-up

- Rightsize compute
- Add cache hit-rate targets
- Use reserved capacity where predictable

## 6. Edge cases

1. Secrets leakage via app settings logs
2. Unbounded egress costs from chatty cross-region traffic
3. Region outage with no tested failover
4. Autoscaling based only on CPU and missing queue metrics

## 7. Interview questions

1. How do you choose Azure hosting model for .NET APIs?
2. How do you design secure secret handling?
3. How do you implement zero downtime deploys?
4. What are your DR validation steps?
5. How do you optimize cloud spend at scale?

## 8. Practice tasks

1. Deploy one .NET service with IaC.
2. Add Key Vault + managed identity integration.
3. Add one canary deployment stage in pipeline.
