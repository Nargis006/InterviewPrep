# Node.js Architecture — How It Works Internally

## 1. What is Node.js?

Node.js is not a programming language. It is a JavaScript runtime built on top of Chrome's V8 engine.

It is designed to build fast, scalable, network-based applications such as:
- REST APIs
- Real-time chat apps
- Streaming services
- Microservices
- Server-side rendering apps

### In simple words
Node.js lets JavaScript run on the server side, outside the browser.

### Core building blocks of Node.js
Node.js is made of a few important parts:
- V8 engine: executes JavaScript code
- Libuv: handles async I/O, filesystem, networking, and the event loop
- Node API layer: exposes built-in modules like fs, http, crypto, os
- Thread pool: performs blocking work such as file I/O and crypto operations
- Event loop: coordinates callbacks and scheduled tasks

---

## 2. How Node.js Works Internally

When you run a Node.js program, the runtime does several things:

1. Starts a process
2. Initializes the V8 engine
3. Loads built-in modules and your application code
4. Executes the main script top to bottom
5. Uses the event loop to manage asynchronous operations
6. Keeps the process alive until there are no pending tasks

### High-level architecture

```mermaid
flowchart LR
    JS[Your JavaScript Code] --> V8[V8 Engine]
    V8 --> NodeAPI[Node.js API Layer]
    NodeAPI --> Libuv[Libuv]
    Libuv --> EventLoop[Event Loop]
    Libuv --> ThreadPool[Thread Pool]
    EventLoop --> Queue[Callback Queue / Task Queue]
```

### Important idea
Node.js is single-threaded for JavaScript execution, but it is not completely single-threaded in the whole system.

It uses:
- one main thread for executing JavaScript
- background threads for some heavy I/O operations
- the event loop to coordinate work efficiently

---

## 3. V8 Engine

V8 is the JavaScript engine developed by Google.

It is responsible for:
- parsing JavaScript
- compiling to machine code
- managing memory
- garbage collection

So when you write JavaScript code in Node.js, V8 is the engine that actually executes it.

### Example
If you write:

```js
const sum = 2 + 3;
console.log(sum);
```

V8 parses and runs that code.

---

## 4. Libuv and the Event Loop

Libuv is one of the most important internals of Node.js.

It provides:
- event loop implementation
- asynchronous I/O support
- thread pool management
- timers
- networking operations

Without libuv, Node.js would not be able to handle many concurrent I/O operations efficiently.

---

## 5. What is the Event Loop?

The event loop is the mechanism that allows Node.js to handle many operations without blocking.

It keeps checking whether:
- a timer has expired
- an I/O task has finished
- a callback is ready to run
- a promise microtask is waiting

### Why it matters
The event loop helps Node.js scale well for I/O-heavy workloads like:
- database access
- file reading/writing
- network requests
- API calls

### Simple analogy
Think of the event loop like a manager in a busy office:
- it keeps assigning tasks
- it does not wait for one task to finish before looking at the next
- it keeps the system moving efficiently

---

## 6. What is the Event Queue?

The event queue is where pending callbacks wait to be processed.

When an asynchronous operation completes, its callback is placed in a queue so the event loop can process it later.

### Common queue types

#### 1. Timers queue
Used for setTimeout and setInterval callbacks.

#### 2. I/O callbacks queue
Used for completed I/O operations.

#### 3. Check queue
Used for setImmediate callbacks.

#### 4. Close callbacks queue
Used for close events such as socket close or file close.

### Important difference
There are also microtasks, especially promises.

Microtasks are processed before the next macrotask.

That means:
- Promise callbacks often run before timer callbacks
- this is important when writing asynchronous code

### Example
```js
console.log('start');

setTimeout(() => console.log('timeout'), 0);

Promise.resolve().then(() => console.log('promise'));

console.log('end');
```

### Output
```text
start
end
promise
timeout
```

### Why?
- synchronous code runs first
- promise microtask runs before the timer callback

---

## 7. Event Loop Phases

The Node.js event loop has several phases:

1. Timers
2. Pending callbacks
3. Idle / prepare
4. Poll
5. Check
6. Close callbacks

### In simple terms
- Timers phase handles expired timers
- Poll phase waits for I/O events
- Check phase handles setImmediate callbacks
- Close callbacks handles close events

### Interview-friendly explanation
> Node.js uses an event loop to process callbacks in phases, allowing it to handle many asynchronous operations without creating a new thread for every request.

---

## 8. What Happens When You Write Code in Node.js?

Let us understand the full flow of a normal Node.js program.

### Example
```js
console.log('First');

setTimeout(() => {
  console.log('Second');
}, 1000);

console.log('Third');
```

### Execution flow
1. The script starts
2. console.log('First') runs immediately
3. setTimeout is registered
4. console.log('Third') runs immediately
5. Node.js does not block waiting for 1 second
6. After 1 second, the timer callback is placed in the event queue
7. The event loop picks it up and prints Second

### Key takeaway
Node.js is good at handling lots of I/O because it does not wait for every operation to finish before moving on.

---

## 9. Single Threaded vs Multi Threaded

A common interview question is:

### Is Node.js single-threaded?
Partly yes.

- JavaScript execution is single-threaded by default
- But Node.js uses background threads for I/O and CPU-bound helpers

### Why this is important
Node.js can handle many concurrent requests efficiently because it uses non-blocking I/O rather than creating one thread per request.

### But note
If you run CPU-heavy work in the main thread, it can block the event loop and hurt performance.

### Example of blocking code
```js
function heavyTask() {
  let sum = 0;
  for (let i = 0; i < 1e10; i++) {
    sum += i;
  }
  return sum;
}

console.log('Start');
heavyTask();
console.log('End');
```

This blocks the event loop because the main thread is busy.

---

## 10. Worker Threads

Worker threads are used when you need true parallelism for CPU-heavy work.

### What are worker threads?
They allow you to run JavaScript in parallel threads.

### Why use them?
- process CPU-intensive tasks in parallel
- avoid blocking the main event loop
- improve performance for heavy computation

### Example use cases
- image processing
- data compression
- large calculations
- video processing

### Important distinction
- Event loop handles async I/O well
- Worker threads are for CPU-bound tasks that need parallel execution

### Simple comparison
- Main thread: handles normal app logic and I/O coordination
- Worker thread: handles heavy computation separately

### Example
```js
const { Worker } = require('worker_threads');

const worker = new Worker('./worker.js');
worker.on('message', msg => console.log(msg));
```

### Interview point
> Worker threads are useful when Node.js needs real parallel execution, but they add complexity and memory overhead.

---

## 11. Thread Pool in Node.js

Node.js has a thread pool managed by libuv.

It is used for operations such as:
- file system operations
- cryptography
- DNS lookups
- compression

### Important note
The thread pool is not used for all async work.
Some operations use OS-level async support directly.

### Why it exists
Some tasks are blocking by nature, so Node.js uses a limited pool of threads to prevent the main thread from being blocked.

---

## 12. How Any Code Runs in Node.js

Here is the full mental model.

### Step 1: Start the process
When you run node app.js, a Node process starts.

### Step 2: Load your module
Node loads your file and parses it.

### Step 3: Execute synchronous code immediately
Any top-level synchronous statements run first.

### Step 4: Register async work
When you call something like:
- setTimeout
- fs.readFile
- http.request
- Promise.then

Node registers the work and returns immediately.

### Step 5: Event loop handles completion
When the async task is complete, its callback is placed in the relevant queue.

### Step 6: Callback runs later
The event loop picks it up and executes the callback.

### Example flow
```js
console.log('A');

setTimeout(() => console.log('B'), 0);

fs.readFile('file.txt', 'utf8', (err, data) => {
  console.log(data);
});

console.log('C');
```

### Execution order
- A prints immediately
- C prints immediately
- file read is handled asynchronously
- B and file callback run when their respective work completes

### Key idea
Node.js is optimized for non-blocking I/O, not for CPU-heavy synchronous computation.

---

## 13. What is Express?

Express is a web framework for Node.js.

It makes it easier to build web applications and APIs.

### Why Express is popular
- simple and minimal
- flexible
- widely used in production
- easy to create routes and middleware

### Express vs Node.js
- Node.js is the runtime
- Express is a framework built on top of Node.js

### Simple example
```js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

---

## 14. How Express Works Internally

Express is built on top of Node's http module.

### Request lifecycle in Express
1. A client sends an HTTP request
2. Node receives it through the HTTP server
3. Express wraps this request and response into req and res objects
4. Middleware runs in order
5. A route handler processes the request
6. The response is sent back to the client

### Middleware concept
Middleware is a function that runs during the request lifecycle.

Example:
```js
app.use((req, res, next) => {
  console.log('Middleware ran');
  next();
});
```

### Why middleware is important
Middleware helps with:
- logging
- authentication
- validation
- error handling
- request parsing

### Express flow diagram

```mermaid
flowchart TD
    Client --> Server[HTTP Server]
    Server --> Middleware1[Middleware 1]
    Middleware1 --> Middleware2[Middleware 2]
    Middleware2 --> Route[Route Handler]
    Route --> Response[Response]
```

---

## 15. Express Interview Topics

### 1. What is middleware in Express?
Middleware are functions that have access to request and response objects and can modify the request flow.

### 2. What is the difference between app.use and app.get?
- app.use is generic for all requests or a specific path
- app.get handles GET requests for a specific route

### 3. What is next() in Express?
next() passes control to the next middleware or route handler.

### 4. Why is Express popular?
It is lightweight, flexible, and makes routing and middleware easy.

### 5. How does Express handle async errors?
Async errors should be handled with try/catch or error middleware, otherwise the process may behave unpredictably.

### 6. What is error middleware?
It is a middleware function with four arguments: err, req, res, next.

Example:
```js
app.use((err, req, res, next) => {
  res.status(500).send('Something broke');
});
```

---

## 16. Common Node.js Interview Questions

### Q1. What is Node.js?
Node.js is a JavaScript runtime used to build server-side and network applications.

### Q2. Why is Node.js fast?
Because it uses non-blocking I/O and an event-driven architecture.

### Q3. What is the event loop?
The event loop is the mechanism that handles asynchronous callbacks and keeps the runtime responsive.

### Q4. What is the difference between setTimeout and setImmediate?
- setTimeout runs after a minimum delay
- setImmediate runs in the check phase of the event loop

### Q5. What is the difference between promises and callbacks?
Promises provide cleaner async flow and better error handling, while callbacks can lead to callback hell.

### Q6. What is the difference between synchronous and asynchronous code?
- synchronous code blocks execution
- asynchronous code allows the program to continue while waiting for work to finish

### Q7. What is a worker thread?
A worker thread is a separate thread used for CPU-bound work to avoid blocking the main event loop.

### Q8. Why should you avoid CPU-heavy work on the main thread?
It blocks the event loop and reduces responsiveness.

### Q9. What is Express?
Express is a minimal web framework for Node.js used to build web apps and APIs.

### Q10. What is middleware in Express?
Middleware is code that runs between the incoming request and the final response.

---

## 17. Interview-Ready Summary

If you are asked this topic in an interview, a strong answer could be:

> Node.js is a JavaScript runtime built on V8 and libuv. It uses a single main thread for JavaScript execution, but it handles asynchronous I/O with an event loop and background threads. The event loop processes callbacks from timers, I/O events, and promises. This makes Node.js highly efficient for I/O-heavy applications. Express is a framework built on top of Node.js that simplifies routing, middleware, and API development.

---

## 18. Final Takeaway

The biggest ideas to remember are:
- Node.js runs JavaScript on the server
- V8 executes the code
- Libuv handles async I/O
- The event loop manages callbacks
- The event queue stores pending work
- Worker threads help with CPU-heavy tasks
- Express makes web development easier using middleware and routing

These concepts form the foundation of Node.js architecture and are commonly asked in interviews.
