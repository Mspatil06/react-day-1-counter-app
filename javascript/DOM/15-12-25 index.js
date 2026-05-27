 //EVENT BUBBLING
  //(Child → Parent → Grand)

document.getElementById("bubble-grand").addEventListener("click", () => {
 console.log("Bubbling: Grand Parent clicked")
})
document.getElementById("bubble-parent").addEventListener("click", () => {
 console.log("Bubbling: Parent clicked")
})
document.getElementById("bubble-child").addEventListener("click", () => {
 console.log("Bubbling: Child clicked")
})
//EVENT CAPTURING
  //(Grand → Parent → Child)

document.getElementById("capture-grand").addEventListener(
 "click",
 () => {
   console.log("Capturing: Grand Parent clicked")
 },
 true
)
document.getElementById("capture-parent").addEventListener(
 "click",
 () => {
   console.log("Capturing: Parent clicked")
 },
 true
)
document.getElementById("capture-child").addEventListener(
 "click",
 () => {
   console.log("Capturing: Child clicked")
 },
 true
)
// EVENT DELEGATION

document.getElementById("itemList").addEventListener("click", function (event) {
 if (event.target.tagName === "LI") {
   console.log("Delegation: You clicked " + event.target.innerText)
 }
})


//NORMAL

function normalExample() {
 console.log("Normal function executed")
}
//THROTTLING

function throttle(func, delay) {
 let canRun = true
 return function () {
   if (canRun) {
     func()
     canRun = false
     setTimeout(() => canRun = true, delay)
   }
 }
}
const throttledExample = throttle(() => {
 console.log("Throttling example executed")
}, 1000)

// DEBOUNCING

function debounce(func, delay) {
 let timer
 return function () {
   clearTimeout(timer)
   timer = setTimeout(func, delay)
 }
}
const debouncedExample = debounce(() => {
 console.log("Debouncing example executed")
}, 1000)

// CALLBACK

function runCallback() {
 function calculate(a, b, callback) {
   callback(a + b)
 }
 calculate(10, 20, function (result) {
   console.log("Callback result:", result)
 })
}
 
//PROMISE RESOLVE
function runResolve() {
 let p = new Promise((resolve, reject) => {
   resolve("Promise resolved")
 })
 p.then(res => console.log(res))
}

//PROMISE REJECT

function runReject() {
 let p = new Promise((resolve, reject) => {
   reject("Promise rejected")
 })
 p.catch(err => console.log(err))
}

//.then()

function runThen() {
 Promise.resolve(".then() executed")
   .then(msg => console.log(msg))
}

//.catch()

function runCatch() {
 Promise.reject(".catch() executed")
   .catch(err => console.log(err))
}
































