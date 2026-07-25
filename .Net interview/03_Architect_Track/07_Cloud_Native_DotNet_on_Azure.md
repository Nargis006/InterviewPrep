# Cloud-Native .NET on Azure

## 1. Core Azure services for .NET architects

1. App Service / AKS / Container Apps
2. Azure SQL / Cosmos DB / Redis
3. Service Bus / Event Hubs
4. API Management
5. Key Vault and Managed Identity
6. Application Insights and Azure Monitor

## 2. Reference architecture

```mermaid
flowchart TB
    U[Users] --> FD[Front Door]
    FD --> APIM[API Management]
    APIM --> API[.NET APIs on AKS/Container Apps]
    API --> SQL[(Azure SQL)]
    API --> REDIS[(Azure Cache for Redis)]
    API --> SB[(Service Bus)]
    SB --> WRK[Worker Services]
    API --> KV[Key Vault]
    API --> AI[App Insights]
    WRK --> AI
```

## 3. Deployment principles

- Infrastructure as Code (Bicep/Terraform)
- Environment promotion `dev -> stage -> prod`
- Blue/green or canary deployment
- Automated rollback based on health checks

## 4. Real-world use case

Launch multi-tenant SaaS:

- API on Container Apps
- SQL for transactions
- Redis for session/cache
- Service Bus for async workflows
- APIM for external partners

## 5. Interview questions

1. AKS vs App Service vs Container Apps?
2. How to handle region outage on Azure?
3. How do you reduce cloud costs in .NET systems?
4. How to secure secrets and certificates?
5. How to implement zero-downtime deployments?
