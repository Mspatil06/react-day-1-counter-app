function callbackExample1() {
 add(2, 3, display)
}
function callbackExample2() {
 multiply(4, 5, display)
}
function add(a, b, callback) {
 callback(a + b)
}
function multiply(a, b, callback) {
 callback(a * b)
}
function promiseExample1() {
 createPromise(true)
}
function promiseExample2() {
 createPromise(false)
}
function createPromise(value) {
 return new Promise(function(resolve, reject) {
   if (value) {
     resolve("Promise Created")
   } else {
     reject("Promise Failed")
   }
 }).then(display).catch(display)
}
function resolveExample1() {
 promiseResolve("Success 1")
}
function resolveExample2() {
 promiseResolve("Success 2")
}
function promiseResolve(msg) {
 return new Promise(function(resolve) {
   resolve(msg)
 }).then(display)
}
function rejectExample1() {
 promiseReject("Error 1")
}
function rejectExample2() {
 promiseReject("Error 2")
}
function promiseReject(msg) {
 return new Promise(function(resolve, reject) {
   reject(msg)
 }).catch(display)
}
function thenExample1() {
 checkNumber(10).then(display)
}
function thenExample2() {
 checkNumber(20).then(display)
}
function catchExample1() {
 checkFail(false).catch(display)
}
function catchExample2() {
 checkFail(false).catch(display)
}
function checkNumber(num) {
 return new Promise(function(resolve) {
   resolve("Number is " + num)
 })
}
function checkFail(value) {
 return new Promise(function(resolve, reject) {
   if (value) {
     resolve("No Error")
   } else {
     reject("Error Occurred")
   }
 })
}
function display(result) {
 document.getElementById("output").innerText = result
}


// 1 new Promise 
// Example 1
let promise1 = new Promise((resolve) => {
resolve("New Promise Example 1: Success")
})

promise1.then(res => console.log(res))

// Example 2

let promise2 = new Promise((resolve, reject) => {
let value = 10
  value > 5 ? resolve("New Promise Example 2: Passed") : reject("Failed")
})

promise2.then(console.log).catch(console.log)

// Example 3

let promise3 = new Promise((resolve) => {
setTimeout(() => resolve("New Promise Example 3: After 1 sec"), 1000)
})

promise3.then(console.log)


// 2.Promise.race – 3 Examples


// Example 1

Promise.race([
new Promise(res => setTimeout(res, 2000, "Race 1: P1")),
new Promise(res => setTimeout(res, 1000, "Race 1: P2"))
]).then(console.log)

// Example 2

Promise.race([
new Promise(res => setTimeout(res, 3000, "Race 2: Slow")),
new Promise(res => setTimeout(res, 500, "Race 2: Fast"))
]).then(console.log)

// Example 3

Promise.race([
Promise.reject("Race 3: Error first"),
Promise.resolve("Race 3: Success")
]).catch(console.log)


// 
// 3.Promise.allSettled – 3 Examples


// Example 1

Promise.allSettled([
  Promise.resolve("AllSettled 1: OK"),
  Promise.reject("AllSettled 1: Error")
]).then(console.log)

// Example 2

Promise.allSettled([
  Promise.resolve(100),
  Promise.resolve(200),
  Promise.resolve(300)
]).then(console.log)

// Example 3
Promise.allSettled([
  Promise.reject("Fail A"),
  Promise.reject("Fail B"),
 Promise.resolve("Success C")
]).then(console.log)


// 4.Promise.any 
// Example 

Promise.any([
  Promise.reject("Any 1: Error"),
  Promise.resolve("Any 1: Success")
]).then(console.log)

// Example 

Promise.any([
  Promise.reject("Any 2: Error 1"),
  Promise.reject("Any 2: Error 2"),
  Promise.resolve("Any 2: First Success")
]).then(console.log)

// Example 

Promise.any([
  new Promise((_, rej) => setTimeout(rej, 500, "Any 3: Failed")),
  new Promise(res => setTimeout(res, 1000, "Any 3: Success"))
]).then(console.log)
 

















