# C# Advanced for Architects - Detailed Study

## 1. What this topic covers

This topic is about writing high-quality C# that is:

- Correct under concurrency and scale
- Efficient in memory and CPU
- Clean for long-term maintainability

## 2. Core building blocks

1. Value types vs reference types
2. Heap vs stack behavior
3. `Span<T>` and low-allocation programming
4. Immutability with `record`
5. Exceptions vs result patterns
6. Generic constraints and reusable design
7. Async state machine implications

## 3. Value type vs reference type with practical impact

- Value type copy semantics can avoid shared mutable bugs.
- Large structs can hurt performance due to copy cost.
- Reference types are flexible but increase heap pressure.

Guideline:

- Use struct for small immutable value objects (`Money`, `Coordinate`).
- Use class for larger entities with identity.

## 4. Allocation-aware coding example

```csharp
public static int CountCommas(ReadOnlySpan<char> input)
{
    int count = 0;
    for (int i = 0; i < input.Length; i++)
    {
        if (input[i] == ',') count++;
    }
    return count;
}
```

Why this matters:

- Avoids substring allocations.
- Safe for high-throughput API parsing.

## 5. Immutability and domain modeling

Use records for commands/events:

```csharp
public sealed record CreateOrderCommand(
    Guid CustomerId,
    IReadOnlyList<OrderLine> Lines,
    string Currency);
```

Benefits:

- Predictable behavior in distributed systems
- Easier testing and logging

## 6. Exceptions and error strategy

Use exceptions for unexpected failures, not regular business flow.

Example business result type:

```csharp
public sealed record Result<T>(bool IsSuccess, T? Value, string? Error);
```

## 7. Scenarios

### Scenario A: High QPS parsing endpoint

- Use spans and pooling to reduce GC.
- Avoid string concatenation in loops.

### Scenario B: Multi-team domain model

- Use immutable contracts and explicit constructor guards.

## 8. Edge cases and pitfalls

1. Boxing in hot paths (interfaces on structs)
2. Closure allocations inside loops
3. Excessive LINQ in latency-critical sections
4. `async void` outside UI/event handlers

## 9. Interview questions and answer direction

1. When to choose struct over class?
2. Why can closure allocations be hidden performance costs?
3. Why is immutability useful in distributed systems?
4. When to avoid exceptions for business errors?
5. How would you reduce GC pressure in a hot endpoint?

Answer structure:

- Mention performance + correctness + maintainability trade-offs.

## 10. Practice tasks

1. Convert one string-heavy method to span-based implementation.
2. Replace mutable request model with immutable record.
3. Measure allocation difference before/after.
