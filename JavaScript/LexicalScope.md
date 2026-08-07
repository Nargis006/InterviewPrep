# Lexical Scope and Lexical Environment

## Definition
JavaScript uses lexical scoping. A function can access variables from the scope where it was created, not where it is called.

## Example
```javascript
function outer() {
  const message = 'Hello';

  function inner() {
    console.log(message);
  }

  inner();
}

outer();
```

### Output
```text
Hello
```

## Scope Chain
```javascript
let a = 10;

function first() {
  let b = 20;

  function second() {
    let c = 30;
    console.log(a + b + c);
  }

  second();
}

first();
```

### Output
```text
60
```

## Important Concept: Shadowing
```javascript
let x = 5;

function test() {
  let x = 10;
  console.log(x);
}

test();
```

### Output
```text
10
```

## Edge Cases
### 1. Block scope with `let`
```javascript
if (true) {
  let value = 100;
  console.log(value);
}

console.log(typeof value);
```

### Output
```text
100
undefined
```

### 2. Function scope with `var`
```javascript
if (true) {
  var value = 100;
}

console.log(value);
```

### Output
```text
100
```

## Interview Questions
- What is lexical scope?
- How does the scope chain work?
- What is variable shadowing?
- Why is `let` preferred over `var` in many cases?

## Short Interview Answer
Lexical scope means a function uses the environment where it was written. That environment forms a scope chain, allowing inner functions to access variables from outer scopes.
