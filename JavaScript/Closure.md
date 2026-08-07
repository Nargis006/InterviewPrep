# Closure in JavaScript

## Definition
A closure is created when a function remembers and can access variables from its lexical scope even after the outer function has finished executing.

## Simple Example
```javascript
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter(); // 1
counter(); // 2
```

### Output
```text
1
2
```

## Why It Matters
Closures are used in:
- data privacy
- function factories
- callbacks
- memoization
- module pattern

## Example: Private Variables
```javascript
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
```

### Output
```text
1
2
1
```

## Common Edge Cases
### 1. Why `let` gives different results than `var`
A closure remembers the variable itself, not just its current value. That is why loop behavior changes depending on whether you use `var` or `let`.

#### Example with `var`
```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

### Output
```text
3
3
3
```

### Why?
`var` is function-scoped. There is only one `i` for the whole function. By the time the `setTimeout` callbacks run, the loop has already finished and `i` has the value `3`. Every closure captures the same variable, so all of them print `3`.

#### Example with `let`
```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

### Output
```text
0
1
2
```

### Why?
`let` is block-scoped. Each iteration creates a new binding of `i`. Every callback closes over a different `i`, so each one prints its own value.

### Important takeaway
- `var` does not create a new binding in each loop iteration.
- `let` does create a new binding per iteration.
- Because closures capture variables by reference, the behavior changes.

### 2. Closures with `var` and `let` in a function factory
```javascript
function createFuncs() {
  const funcs = [];

  for (var i = 0; i < 3; i++) {
    funcs.push(() => console.log(i));
  }

  return funcs;
}

const funcs = createFuncs();
funcs[0]();
funcs[1]();
funcs[2]();
```

### Output
```text
3
3
3
```

If we use `let` instead:
```javascript
function createFuncsWithLet() {
  const funcs = [];

  for (let i = 0; i < 3; i++) {
    funcs.push(() => console.log(i));
  }

  return funcs;
}

const funcsWithLet = createFuncsWithLet();
funcsWithLet[0]();
funcsWithLet[1]();
funcsWithLet[2]();
```

### Output
```text
0
1
2
```

### 3. Stale closure values
```javascript
function createFuncs() {
  const funcs = [];

  for (let i = 0; i < 3; i++) {
    funcs.push(() => console.log(i));
  }

  return funcs;
}

const funcs = createFuncs();
funcs[0]();
funcs[1]();
funcs[2]();
```

### Output
```text
0
1
2
```

### Why this works
Each callback captures its own `i` from that iteration. So the closure keeps the right value even after the loop finishes.

## Interview Questions
- What is a closure?
- How is a closure different from a regular function?
- Why does `var` inside loops create unexpected behavior with closures?
- What is the difference between lexical scope and closure?
- Why does `let` preserve the correct value in loop closures?

## Short Interview Answer
A closure is a function that remembers variables from its lexical scope even after the outer function has finished running. `var` is function-scoped, so loop closures share one variable, while `let` is block-scoped, so each loop iteration creates a new binding and each closure keeps the correct value.
