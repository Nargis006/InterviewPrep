# Debouncing and Throttling in JavaScript

## Definition
- Debouncing delays the execution until a pause occurs.
- Throttling limits how often a function is called over time.

## Debounce Example
```javascript
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const log = debounce(() => console.log('Search fired'), 300);

log();
log();
log();
```

### Output
```text
Search fired
```

## Throttle Example
```javascript
function throttle(fn, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const throttled = throttle(() => console.log('Scroll event'), 1000);
throttled();
throttled();
throttled();
```

### Output
```text
Scroll event
```

## Difference
- Use debounce for search boxes and resize events.
- Use throttle for scroll and mousemove events.

## Edge Cases
### 1. Leading vs trailing behavior
```javascript
function debounceImmediate(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```
This version is trailing by default. If you need immediate execution, you can add a leading-edge option.

### 2. Multiple rapid calls
```javascript
const handler = throttle(() => console.log('clicked'), 200);
handler();
handler();
handler();
```

### Output
```text
clicked
```

## Interview Questions
- What is the difference between debounce and throttle?
- When would you use debounce in a search input?
- Why is throttling useful for scroll events?

## Short Interview Answer
Debounce waits for inactivity before running the function, while throttle ensures the function runs at most once in a given interval.
