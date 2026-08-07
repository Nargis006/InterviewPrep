# `this` in JavaScript

## Definition
The value of `this` depends on how a function is called, not where it is defined.

## 1. Global Context
```javascript
console.log(this === globalThis);
```

### Output
```text
true
```with code examples and output

## 2. Object Method
```javascript
const person = {
  name: 'Meera',
  greet() {
    console.log(this.name);
  }
};

person.greet();
```

### Output
```text
Meera
```

## 3. `call()` / `apply()` / `bind()`
```javascript
const user = { name: 'Nina' };

function show() {
  console.log(this.name);
}

show.call(user);
show.apply(user);
const bound = show.bind(user);
bound();
```

### Output
```text
Nina
Nina
Nina
```

## 4. Constructor Function
```javascript
function Car(name) {
  this.name = name;
}

const car = new Car('BMW');
console.log(car.name);
```

### Output
```text
BMW
```

## 5. Arrow Function
```javascript
const obj = {
  value: 42,
  normal() {
    console.log(this.value);
  },
  arrow: () => {
    console.log(this.value);
  }
};

obj.normal();
obj.arrow();
```

### Output
```text
42
undefined
```

## Edge Cases
### 1. Lost `this` in callbacks
```javascript
const obj = {
  name: 'Sam',
  print() {
    console.log(this.name);
  }
};

const fn = obj.print;
fn();
```

### Output
```text
undefined
```

### 2. Using `bind()` to fix it
```javascript
const fixed = obj.print.bind(obj);
fixed();
```

### Output
```text
Sam
```

## Interview Questions
- What does `this` refer to in JavaScript?
- How is `this` different in arrow functions?
- Why does `this` change inside callbacks?

## Short Interview Answer
`this` is determined by the call site. In methods, it refers to the object; in functions called normally, it becomes global/undefined in strict mode; and with `call`, `apply`, or `bind`, you can explicitly control it.
