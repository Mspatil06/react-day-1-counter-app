//Global Variables
let count = 0
let intervalId = null // Stores the ID returned by setInterval

// DOM Element References
const counterDisplay = document.getElementById('counter-display')
const startButton = document.getElementById('start-button')
const stopButton = document.getElementById('stop-button')

// Functions
//   Updates the counter value on the webpage (DOM Manipulation)
function updateDisplay() {
// 1. DOM Manipulation: Update the text content of the display element
counterDisplay.textContent = count
}

//  Starts the counter using setInterval
function startCounter() {
// Prevent starting a new interval if one is already running
    if (intervalId !== null) {
      console.log("Counter is already running.")
     return
}

// 2. SetInterval: Start the timer
// This function will run every 1000 milliseconds (1 second)
intervalId = setInterval(() => {
count++ // Increment the counter
updateDisplay() // Update the UI
}, 1000); // 1000ms = 1 second
console.log("Counter started. Interval ID:", intervalId)
startButton.disabled = true // Optional: Disable start button while running
stopButton.disabled = false

}


//   Stops the counter using clearInterval
function stopCounter() {
 // 3. ClearInterval: Stop the timer using the stored ID
 if (intervalId !== null) {
 clearInterval(intervalId)
console.log("Counter stopped.")

intervalId = null // Reset the ID so startCounter can run again
startButton.disabled = false // Optional: Re-enable start button
stopButton.disabled = true
    } else {
  console.log("Counter is not running.")
    }

}

//  Event Listeners (Attach functions to button clicks)
startButton.addEventListener('click', startCounter)
stopButton.addEventListener('click', stopCounter)

// Initialize the display to 0 when the page loads
updateDisplay()
stopButton.disabled = true



// EVENT BUBBLING (2 Examples)
// Example 1
document.getElementById("bubParent1").addEventListener("click", () => {
console.log("Parent 1 clicked")
})
document.getElementById("bubChild1").addEventListener("click", () => {
console.log("Child 1 clicked")
})

// Example 2
document.getElementById("bubParent2").addEventListener("click", () => {
console.log("Parent 2 clicked")
})
document.getElementById("bubChild2").addEventListener("click", () => {
console.log("Child 2 clicked")
})


//EVENT CAPTURING (2 Examples)
// Example A

document.getElementById("capParent1").addEventListener(
 "click",
() => console.log("Parent A capturing"),
{ capture: true }
)
document.getElementById("capChild1").addEventListener(
"click",
 () => console.log("Child A capturing"),
{ capture: true }
)

// Example B
document.getElementById("capParent2").addEventListener(
"click",
() => console.log("Parent B capturing"),
{ capture: true }
)
document.getElementById("capChild2").addEventListener(
"click",
() => console.log("Child B capturing"),
{ capture: true }
)

//EVENT DELEGATION (2 Examples)
// Example 1
document.getElementById("menu1").addEventListener("click", (event) => {
if (event.target.classList.contains("item")) {
console.log("Menu 1 clicked:", event.target.textContent)
  }
})

// Example 2
document.getElementById("menu2").addEventListener("click", (event) => {
 if (event.target.classList.contains("item")) {
 console.log("Menu 2 clicked:", event.target.textContent)
 }
})
 








