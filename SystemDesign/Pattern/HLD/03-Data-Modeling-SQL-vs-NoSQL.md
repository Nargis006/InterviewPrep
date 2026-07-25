# Data Modeling and Storage Selection - Third Foundation Topic

## 1. Why this is early in sequence

Most architecture failures come from bad data model and wrong storage choice.

## 2. Selection Framework

Pick storage by access pattern and consistency requirement.

### Use SQL when

- Strong consistency and transactions matter.
- Complex joins and relational integrity are required.
- Example: orders, payments, invoicing.

### Use NoSQL when

- Massive scale and flexible schema required.
- Access pattern is key-based/document-based.
- Example: user sessions, activity feeds, product catalog snapshots.

## 3. Hybrid Is Normal

- Core transaction path -> SQL
- Read-heavy personalized view -> NoSQL/cache/search index

## 4. Access-Pattern-First Design

Ask before schema design:

1. What are top 5 queries?
2. Read/write ratio?
3. Range query or key lookup?
4. TTL needed?
5. Multi-region read pattern?

## 5. Example - Order Domain Schema (SQL)

```sql
CREATE TABLE orders (
  order_id UNIQUEIDENTIFIER PRIMARY KEY,
  customer_id UNIQUEIDENTIFIER NOT NULL,
  status NVARCHAR(30) NOT NULL,
  total_amount DECIMAL(18,2) NOT NULL,
  created_at DATETIME2 NOT NULL,
  updated_at DATETIME2 NOT NULL
);

CREATE TABLE order_items (
  order_id UNIQUEIDENTIFIER NOT NULL,
  line_no INT NOT NULL,
  product_id UNIQUEIDENTIFIER NOT NULL,
  qty INT NOT NULL,
  unit_price DECIMAL(18,2) NOT NULL,
  PRIMARY KEY (order_id, line_no),
  FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

CREATE INDEX ix_orders_customer_created ON orders(customer_id, created_at DESC);
```

## 6. Example - Product Catalog Document (NoSQL)

```json
{
  "productId": "P-1001",
  "name": "Mechanical Keyboard",
  "category": "Accessories",
  "price": 89.99,
  "attributes": {
    "switch": "Brown",
    "layout": "TKL"
  },
  "inventoryByRegion": {
    "us-east": 120,
    "eu-west": 60
  },
  "updatedAt": "2026-07-24T10:22:00Z"
}
```

## 7. Data Partitioning Basics

- Hash partition by customer_id -> good distribution.
- Range partition by created_at -> efficient archival and time-based queries.
- Tenant partition -> isolation and compliance.

## 8. Trade-off Matrix

| Dimension | SQL | NoSQL |
|---|---|---|
| Strong transactions | Strong | Limited / model dependent |
| Flexible schema | Moderate | High |
| Horizontal write scale | Moderate | High |
| Join capabilities | High | Low |
| Operational complexity | Moderate | Moderate to High |

## 9. Migration Pattern - CQRS Read Model

```mermaid
flowchart LR
    W[Write Model SQL] --> E[Domain Events]
    E --> R[Read Model NoSQL]
    R --> API[Low-latency Read API]
```

## 10. .NET Snippet - Repository Split by Use Case

```csharp
public interface IOrderWriteRepository
{
    Task CreateOrderAsync(Order order, CancellationToken ct);
    Task UpdateStatusAsync(Guid orderId, string status, CancellationToken ct);
}

public interface IOrderReadRepository
{
    Task<OrderSummaryDto?> GetOrderSummaryAsync(Guid orderId, CancellationToken ct);
    Task<IReadOnlyList<OrderSummaryDto>> GetByCustomerAsync(Guid customerId, int take, CancellationToken ct);
}
```

This separation helps apply SQL for write model and NoSQL/cache for read model.

## 11. Common Mistakes

- Choosing DB by trend, not use case.
- Missing indexes for top queries.
- Ignoring data retention and archival.
- Overusing joins on ultra-high traffic paths.

## 12. Interview Q&A

1. **Q: SQL or NoSQL for ecommerce?**
   **Answer:** Hybrid. SQL for orders/payments, NoSQL/search index/cache for catalog and fast reads.

2. **Q: How do you avoid hot partitions?**
   **Answer:** Choose high-cardinality partition key and monitor key distribution.

3. **Q: When denormalization is acceptable?**
   **Answer:** Read-heavy patterns where duplicate data is manageable with event-driven updates.

## 13. Practice Task

Model data for a chat app:

1. Message write path
2. Conversation list read path
3. Search path
4. Retention and archival policy
