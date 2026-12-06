/*
part 1 =>

(Q1) 

The Event Loop is one of the most important concepts in Node.js. It is responsible for managing asynchronous operations and allowing Node.js to handle multiple tasks without blocking the main JavaScript thread.
              --------------------------------------------------------------------------------------
(Q2)

libuv is a multi-platform C library that provides support for asynchronous I/O operations in Node.js.
        It is responsible for managing the Event Loop, handling asynchronous operations, and providing a Thread Pool for certain tasks.

libuv plays an important role in Node.js by providing the underlying infrastructure for asynchronous and non-blocking operations.

Its main responsibilities are:
1. Event Loop Management: Manages the Event Loop and coordinates the execution of asynchronous callbacks.
2. Thread Pool: Provides background worker threads to handle certain operations, such as file system operations and DNS lookups.
3. Asynchronous I/O: Handles I/O operations without blocking the main JavaScript thread.
4. Cross-Platform Support: Allows Node.js to perform asynchronous operations across Windows, Linux, and macOS.
5. Timers Management: Provides timer functionality for operations such as setTimeout() and setInterval().
              -----------------------------------------------------------------------------

(Q3)

Node.js handles asynchronous operations using a combination of V8 Engine, libuv, Event Loop, Operating System APIs, and Thread Pool.
This allows Node.js to execute JavaScript on a single main thread while handling multiple asynchronous operations without blocking the execution of other JavaScript code

             -------------------------------------------------------------------------------------------
(Q4)

1. Call Stack
The Call Stack is a data structure that keeps track of function execution.
Ex : 
function first() {
    second();
    console.log("First");
}

function second() {
    console.log("Second");
}

first();

2. Event Queue
The Event Queue is a general term for queues that hold callbacks waiting to be executed.
Ex: 
console.log("Start");

setTimeout(() => {
    console.log("Timer Callback");
}, 1000);

console.log("End");

3. Event Loop
The Event Loop is a mechanism that coordinates asynchronous callback execution.
console.log("Start");

setTimeout(() => {
  console.log("Timer Callback");
}, 0);

console.log("End");
              ----------------------------------------------------------------------------------------
(Q5)
The Thread Pool is a group of background threads managed by libuv in Node.js.
Its main purpose is to execute certain time-consuming operations in the background without blocking the main JavaScript thread.
Node.js executes JavaScript on the main thread.
libuv manages a Thread Pool.
Background threads execute supported operations.
When an operation finishes, its callback can be scheduled for execution by the Event Loop.
Default size = 4 threads.

to Set the Thread Pool Size => Node.js uses an environment variable called: UV_THREADPOOL_SIZE
                 ----------------------------------------------------------------------------------------
                
(Q6)

1. Blocking Code (Synchronous)
Blocking code means that Node.js must wait for the current operation to finish before moving to the next line.
Ex:
const fs = require("node:fs");

console.log("Start");

const data = fs.readFileSync("data.txt", "utf8");

console.log(data);

console.log("End");


2. Non-Blocking Code (Asynchronous)
Non-blocking code means Node.js starts an operation and continues executing other code without waiting for that operation to finish.

Ex :
const fs = require("node:fs");

console.log("Start");

fs.readFile("data.txt", "utf8", (err, data) => {
    if (err) throw err;

    console.log(data);
});

console.log("End");
*/

// Part 2

const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const filePath = path.resolve("users.json");

app.use(express.json());

// (Q1) =>>>
app.post("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json"));

  const { name, age, email } = req.body;

  if (users[email]) {
    return res.json({ message: "Email already exists." });
  }

  users[email] = { name, age, email };

  fs.writeFileSync("users.json", JSON.stringify(users));

  res.json({ message: "User added successfully." });
});

//(Q2)

app.patch("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  const id = req.params.id;

  if (!users[id]) {
    return res.json({ message: "User ID not found." });
  }

  const { name, age, email } = req.body;

  if (name !== undefined) users[id].name = name;
  if (age !== undefined) users[id].age = age;
  if (email !== undefined) users[id].email = email;

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({ message: "User age updated successfully." });
});

// (Q3)

app.delete("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  let id = req.params.id;

  if (!users[id]) {
    return res.json({ message: "User ID not found." });
  }

  delete users[id];

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({ message: "User deleted successfully." });
});

// (Q4)

app.get("/user/getByName", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  let name = req.query.name;

  for (let id in users) {
    if (users[id].name === name) {
      return res.json({
        id: id,
        name: users[id].name,
        age: users[id].age,
        email: users[id].email,
      });
    }
  }

  res.json({ message: "User name not found." });
});

//(Q5)

app.get("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  let result = [];

  for (let id in users) {
    result.push({
      id: id,
      name: users[id].name,
      age: users[id].age,
      email: users[id].email,
    });
  }

  res.json(result);
});

//(Q6)

app.get("/user/filter", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  let minAge = Number(req.query.minAge);

  let result = [];

  for (let id in users) {
    if (users[id].age >= minAge) {
      result.push({
        id: id,
        name: users[id].name,
        age: users[id].age,
        email: users[id].email,
      });
    }
  }

  if (result.length === 0) {
    return res.json({ message: "no user found" });
  }

  res.json(result);
});

//(Q7)

app.get("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8") || "{}");

  let id = req.params.id;

  if (!users[id]) {
    return res.json({ message: "User not found." });
  }

  res.json({
    id: id,
    name: users[id].name,
    age: users[id].age,
    email: users[id].email,
  });
});

app.listen(3000, () => {
  console.log("Server running");
});
