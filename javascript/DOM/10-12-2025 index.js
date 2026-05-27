// getElementById
let heading = document.getElementById("mainHeading")
heading.style.color = "blue"
console.log("ID:", heading.innerText)

//getElementsByClassName 
let msgs = document.getElementsByClassName("msg")
msgs[0].style.color = "green"
msgs[1].style.color = "purple"
console.log("ClassName:", msgs)

//getElementsByTagName 
let divs = document.getElementsByTagName("div")
divs[0].style.background = "lightyellow"
divs[1].style.background = "lightgray"
console.log("TagName:", divs)

//querySelector 
// (selects first matching element)
let firstMsg = document.querySelector(".msg")
firstMsg.style.fontWeight = "bold"
console.log("querySelector:", firstMsg.innerText)

//querySelectorAll
// (selects all matching elements)
let allParagraphs = document.querySelectorAll("p")
allParagraphs.forEach((p, index) => {
   p.style.border = "1px solid black"
   console.log(`querySelectorAll para ${index}:`, p.innerText)
})

// Event Example 
   document.getElementById("btn").onclick = function() {
   heading.innerText = "Button Clicked!"
}

//Dom Traversing


// parentElement Example
let p = document.getElementById("para")
console.log("Parent Element:", p.parentElement)

// children Example
let list = document.getElementById("myList")
console.log("Children of UL:", list.children)

// before() Example
let cssItem = document.getElementById("item2")
let newBefore = document.createElement("li")
newBefore.textContent = "Inserted Before CSS"
cssItem.before(newBefore)

// after() Example
let jsItem = document.getElementById("item3")
let newAfter = document.createElement("li")
newAfter.textContent = "Inserted After JS"
jsItem.after(newAfter)

// Siblings Example
let firstItem = document.getElementById("item1")
console.log("Next Sibling:", firstItem.nextElementSibling)

let thirdItem = document.getElementById("item3")
console.log("Previous Sibling:", thirdItem.previousElementSibling)


//Asyncronous

console.log("one")

setTimeout(() => {
   console.log("two")
},0)


setTimeout(() => {
   console.log("two 1")
},2000)

console.log("three")

let sum=0
for(let i=0;i<10000;i++){
   sum+=i
}
 console.log(sum)

//setInterval
let M=setInterval(() => {
   console.log("four")
},1000)

//clearinterval
setTimeout(() => {
   clearInterval(M)
}, 6000)

// print helloworld 5 times
for(let i=0;i<5;i++){
   console.log("hello world")
}

// 1) setTimeout examples
setTimeout(() => {
   console.log("Hello after 1 second")
}, 1000)
// Example 2
setTimeout(function() {
   console.log(" This runs after 2 seconds")
}, 2000)
// Example 3
setTimeout(() => {
   let a = 10, b = 20
   console.log(" Sum =", a + b)
}, 1500)

// 2) setInterval examples

let count1 = 0
setInterval(() => {
   count1++;
   console.log("Interval :", count1)
}, 1000)
// Example 2
let n = 5;
setInterval(() => {
   console.log("Interval : Countdown =", n--)
}, 2000)
// Example 3
setInterval(() => {
   let time = new Date().toLocaleTimeString()
   console.log("Interval: Time =", time)
}, 3000)


// 3) clearInterval examples

// Example 1
let x = 1
let stop1 = setInterval(() => {
   console.log("clearInterval :", x++)
   if (x > 5) {
       clearInterval(stop1)
       console.log("Stopped Example 1")
   }
}, 1000)
// Example 2
let y = 10
let stop2 = setInterval(() => {
   console.log("clearInterval :", y--)
   if (y < 5) {
       clearInterval(stop2)
       console.log("Stopped Example 2")
   }
}, 1200)
// Example 3
let num = 1
let stop3 = setInterval(() => {
   console.log("clearInterval =", num)
   if (num === 3) {
       clearInterval(stop3)
       console.log("Stopped Example 3")
   }
   num++
}, 800)

// 4) clearTimeout examples
// Example 1
let t1 = setTimeout(() => {
   console.log("Should not print ")
}, 2000)
clearTimeout(t1)
// Example 2
let t2 = setTimeout(() => {
   console.log("Should not print ")
}, 1500)
clearTimeout(t2)
// Example 3
let t3 = setTimeout(() => {
   console.log("Should not print ")
}, 3000)
clearTimeout(t3)
















