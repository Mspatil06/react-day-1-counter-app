//Strings
// string is a sequence of character used to represent text

let str= "Arjun"
console.log(str[0])

// Template Literals

// let specialSentence=`This is a template literal ${1+2+3}`
console.log("special\tSentence")


//string methods in js
// these are inbuilt functions to manipulate functions

let str1="ARJUN"



let fullname=prompt("Enter your full name without spaces")
let username="@"+fullname+fullname.length
console.log(username)   


//Arrays 
// Collection of items

//looping over an array
   


 // Async JavaScript demo without semicolons
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
async function fetchData(id) {
 await delay(100)
 return { id, value: `Item ${id}` }
}
async function processData(item) {
 await delay(50)
 return { ...item, processed: true }
}
async function saveData(item) {
 await delay(50)
 return { ...item, saved: true }
}
async function pipeline(id) {
 const data = await fetchData(id)
 const processed = await processData(data)
 const saved = await saveData(processed)
 return saved
}
async function runSequential() {
 const results = []
 for (let i = 1; i <= 5; i++) {
   const result = await pipeline(i)
   results.push(result)
 }
 return results
}
async function runParallel() {
 const promises = []
 for (let i = 6; i <= 10; i++) {
   promises.push(pipeline(i))
 }
 const results = await Promise.all(promises)
 return results
}
async function runWithRace() {
 const p1 = delay(200).then(() => 'slow')
 const p2 = delay(100).then(() => 'fast')
 const winner = await Promise.race([p1, p2])
 return winner
}
async function errorProneTask(id) {
 await delay(30)
 if (id % 2 === 0) {
   throw new Error(`Error on ${id}`)
 }
 return `Success ${id}`
}
async function handleErrors() {
 const results = []
 for (let i = 1; i <= 5; i++) {
   try {
     const res = await errorProneTask(i)
     results.push(res)
   } catch (e) {
     results.push(e.message)
   }
 }
 return results
}
async function * asyncGenerator() {
 let i = 0
 while (i < 5) {
   await delay(40)
   yield i++
 }
}
async function consumeGenerator() {
 const values = []
 for await (const val of asyncGenerator()) {
   values.push(val)
 }
 return values
}
async function chainedPromises() {
 return delay(50)
   .then(() => 'step1')
   .then(res => res + '-step2')
   .then(res => res + '-step3')
}
async function timeoutWrapper(promise, ms) {
 const timeout = new Promise((_, reject) =>
   setTimeout(() => reject(new Error('Timeout')), ms)
 )
 return Promise.race([promise, timeout])
}
async function testTimeout() {
 try {
   const result = await timeoutWrapper(delay(200), 100)
   return result
 } catch (e) {
   return e.message
 }
}
async function main() {
 const seq = await runSequential()
 console.log('Sequential', seq)
 const par = await runParallel()
 console.log('Parallel', par)
 const race = await runWithRace()
 console.log('Race winner', race)
 const errors = await handleErrors()
 console.log('Handled Errors', errors)
 const gen = await consumeGenerator()
 console.log('Generator values', gen)
 const chain = await chainedPromises()
 console.log('Chained', chain)
 const timeout = await testTimeout()
 console.log('Timeout test', timeout)
}
main()

// extra async utilities
async function retry(fn, retries = 3) {
 try {
   return await fn()
 } catch (e) {
   if (retries <= 0) throw e
   return retry(fn, retries - 1)
 }
}
async function testRetry() {
 let count = 0
 const task = async () => {
   count++
   if (count < 3) { throw new Error('Fail') } else { return 'Success' }
 }
 return retry(task, 3)
}





