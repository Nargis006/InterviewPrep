# call(), apply(), and bind() in JavaScript

## Definition
These methods let you explicitly control the value of `this` when a function is invoked.

## 1. When to use them in real life
They are useful when:
- you want to borrow a method from another object
- you need to pass a function as a callback but still keep the correct object context
- you want to invoke a function with a specific `this`
- you need to pass multiple arguments efficiently

## 2. `call()` example
```javascript
const person = {
  name: 'Asha'
};

function greet(city, country) {
  console.log(`Hello ${this.name} from ${city}, ${country}`);
}

greet.call(person, 'Pune', 'India');
```

### Output
```text
Hello Asha from Pune, India
```

### Real-world use case
Borrowing a method from one object to another:
```javascript
const teacher = {
  name: 'Mr. Sharma',
  introduce(subject) {
    console.log(`${this.name} teaches ${subject}`);
  }
};

const student = { name: 'Riya' };
teacher.introduce.call(student, 'Math');
```

### Output
```text
Riya teaches Math
```

## 3. `apply()` example
```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add.apply(null, [2, 3, 4]));
```

### Output
```text
9
```

### Real-world use case
Useful when you already have arguments in an array:
```javascript
const numbers = [10, 20, 30];
console.log(Math.max.apply(null, numbers));
```

### Output
```text
30
```

## 4. `bind()` example
```javascript
const student = {
  name: 'Ravi',
  greet() {
    console.log(`Hi, ${this.name}`);
  }
};

const greetFn = student.greet.bind(student);
greetFn();
```

### Output
```text
Hi, Ravi
```

### Real-world use case
Preserving `this` in callbacks or event handlers:
```javascript
const button = {
  label: 'Submit',
  click() {
    console.log(`Clicked ${this.label}`);
  }
};

setTimeout(button.click.bind(button), 1000);
```

## 5. Key difference
- `call()` passes arguments one by one
- `apply()` passes arguments as an array
- `bind()` returns a new function with fixed `this`

## 6. What happens inside a parent function?
```javascript
function outer() {
  function inner() {
    console.log(this);
  }

  inner.call({ name: 'Inside parent' });
}

outer();
```

### Output
```text
{ name: 'Inside parent' }
```

### Explanation
The inner function is defined inside `outer`, but `call()` gives it a custom context. So `this` is no longer the default one.

## 7. What happens inside an object?
```javascript
const obj = {
  name: 'Nina',
  show() {
    console.log(this.name);
  }
};

obj.show();
```

### Output
```text
Nina
```

If the method is taken out and called separately:
```javascript
const fn = obj.show;
fn();
```

### Output
```text
undefined
```

### Why?
Because now the function is called as a normal function, so `this` is lost.

## 8. What happens inside a class?
```javascript
class Counter {
  constructor() {
    this.count = 0;
  }

  increment() {
    this.count++;
    console.log(this.count);
  }
}

const counter = new Counter();
const inc = counter.increment.bind(counter);
inc();
inc();
```

### Output
```text
1
2
```

### Explanation
Inside a class, methods are usually called on an instance. If you pass the method around, `bind()` helps keep the instance as `this`.

## 9. Edge cases
### 1. `bind()` preserves `this`
```javascript
const obj = {
  value: 10,
  show() {
    console.log(this.value);
  }
};

const f = obj.show.bind({ value: 20 });
f();
```

### Output
```text
20
```

### 2. `call()` with `null` or `undefined`
```javascript
function demo() {
  console.log(this === globalThis);
}

demo.call(null);
```

### Output
```text
true
```

### 3. `apply()` with array-like arguments
```javascript
function greet(firstName, lastName) {
  console.log(firstName + ' ' + lastName);
}

greet.apply(null, ['John', 'Doe']);
```

### Output
```text
John Doe
```

## 10. Interview questions
- What is the difference between `call`, `apply`, and `bind`?
- Why would you use `bind` in event handlers?
- How do these methods help with `this` binding?
- What happens if you pass a method from an object into a variable?
- Why does `this` change inside a nested function?

## 11. Short interview answer
`call`, `apply`, and `bind` all help you control the value of `this`. `call` uses comma-separated arguments, `apply` uses an array, and `bind` creates a new function that keeps the chosen context for later use.
