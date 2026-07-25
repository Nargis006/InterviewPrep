# Quick Revision - C# Advanced

## 60-second recap

1. Use value vs reference types intentionally.
2. Avoid hidden allocations in hot paths.
3. Prefer immutable contracts for distributed systems.
4. Use exceptions for exceptional cases only.
5. Design APIs for clarity, stability, and async safety.

## Must remember

- `Span<T>` helps reduce allocations.
- Large structs can be expensive to copy.
- Closures and LINQ can allocate unexpectedly.
- `async void` is usually a code smell.

## Interview one-liner

"I optimize C# for both correctness and performance by controlling allocations, using immutable contracts, and designing explicit async-safe APIs."
