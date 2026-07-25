# C# Advanced for Architects

## 1. What architect-level C# mastery means

You should know not only syntax, but runtime implications:

- Allocation patterns and GC pressure
- Value vs reference semantics
- Async state machine behavior
- API design for correctness and evolution

## 2. High-impact concepts

1. Value types vs reference types
2. `Span<T>`, `Memory<T>`, slicing without allocations
3. `record`, immutability, and domain modeling
4. Delegates, lambdas, closures and hidden allocations
5. Exception cost and error-flow design
6. Generic constraints and reusable abstractions

## 3. Performance-aware coding example

```csharp
public static int CountMatches(ReadOnlySpan<char> input, char needle)
{
    int count = 0;
    for (int i = 0; i < input.Length; i++)
    {
        if (input[i] == needle)
            count++;
    }
    return count;
}
```

Why this matters:

- Works on spans, avoids substring allocations.
- Useful for high-throughput text processing APIs.

## 4. API design principles

- Keep public contracts stable.
- Prefer explicit DTOs over leaking entity classes.
- Use cancellation tokens for all I/O operations.
- Make async methods suffix `Async` and avoid blocking calls.

## 5. Real-world use case

In payment systems, predictable memory and low latency matter. Using pooled buffers, immutable command models, and strict error handling reduces tail latency and production incidents.

## 6. Interview questions

1. Why can boxing hurt performance?
2. What allocations are caused by closures?
3. When to use `struct` and when not to?
4. Why is immutability useful in distributed systems?
5. What are pitfalls of exceptions for control flow?
