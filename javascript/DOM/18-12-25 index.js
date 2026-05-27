// JS ONLY - Promise Examples
 // New Promise
 
const newPromise = new Promise((resolve, reject) => {
 setTimeout(() => {
 resolve("New Promise resolved")
 }, 1000)
 })
 newPromise.then(result => console.log(result))
 
// Common promises
 const p1 = new Promise(resolve =>
 
setTimeout(() => resolve("Promise 1"), 2000)
 )
 const p2 = new Promise(resolve =>
 setTimeout(() => resolve("Promise 2"), 1000)
 )
const p3 = new Promise((_, reject) =>
 
setTimeout(() => reject("Promise 3 rejected"), 1500)
 )
 
// Promise.race()
 Promise.race([p1, p2, p3])
 .then(result => console.log("Race:", result))
 .catch(error => console.log("Race Error:", error))
 
// Promise.allSettled()
 Promise.allSettled([p1, p2, p3])
 .then(result => console.log("AllSettled:", result))
 
// Promise.any()
 Promise.any([p3, p1, p2])
 .then(result => console.log("Any:", result))
 .catch(error => console.log("All promises failed"))



// Async & Await 
function getNumber() {
 return new Promise((resolve) => {
   setTimeout(() => {
     resolve(10)
   }, 1000)
 })
}
function getSquare(num) {
 return new Promise((resolve) => {
   setTimeout(() => {
     resolve(num * num)
   }, 1000)
 })
}
async function calculate() {
 try {
   console.log("Starting...")
   let number = await getNumber()
   console.log("Number:", number)
   let square = await getSquare(number)
   console.log("Square:", square)
   console.log("Calculation completed")
 } catch (error) {
   console.log("Error occurred:", error)
 }
}
calculate()


// Async & Await

function delay(message, time) {
return new Promise((resolve) => {
setTimeout(() => {
resolve(message)
}, time)
})
}

async function runTask() {
try {
console.log("Task started")
let msg1 = await delay("Loading data...", 1000)
console.log(msg1)
 let msg2 = await delay("Processing data...", 1000)
console.log(msg2)
let msg3 = await delay("Task completed successfully!", 1000)
console.log(msg3)
  } catch (error) {
console.log("Error:", error)
 }
}
runTask()
 
// Destructuring Examples
// 1. Basic Object Destructuring
const car = {
 brand: "Toyota",
 model: "Innova",
 year: 2022
}
const { brand, model, year } = car
console.log(brand, model, year)

// 2. Object Destructuring with Rename
const user = {
 name: "Mallikarjun",
 age: 23
}
const { name: userName, age } = user
console.log(userName, age)

// 3. Object Destructuring with Default Value
const employee = {
 name: "Ramesh"
}
const { name, salary = 25000 } = employee
console.log(name, salary)

// 4. Array Destructuring
const colors = ["Red", "Green", "Blue"]
const [firstColor, secondColor, thirdColor] = colors
console.log(firstColor, secondColor, thirdColor)

// 5. Skipping Values in Array Destructuring
const numbers = [10, 20, 30, 40]
const [first, , third] = numbers
console.log(first, third)








































