//Normal event
//Throttling
//Debouncing

// NORMAL EVENT 
const normalBtn = document.getElementById("normalBtn")
const normalOutput = document.getElementById("normalOutput")
normalBtn.addEventListener("click", () => {
   normalOutput.innerText = "Button clicked at " + new Date().toLocaleTimeString()
})

//THROTTLING 
const throttleOutput = document.getElementById("throttleOutput")
function throttle(func, delay) {
   let lastCall = 0
   return function () {
       const now = new Date().getTime()
       if (now - lastCall >= delay) {
           lastCall = now
           func()
       }
   }
}
function showScrollTime() {
   throttleOutput.innerText = "Scroll event at " + new Date().toLocaleTimeString()
}
window.addEventListener("scroll", throttle(showScrollTime, 1000))

// DEBOUNCING 
const searchBox = document.getElementById("searchBox")
const debounceOutput = document.getElementById("debounceOutput")
function debounce(func, delay) {
   let timer
   return function () {
       clearTimeout(timer)
       timer = setTimeout(() => {
           func()
       }, delay)
   }
}
function showSearchText() {
   debounceOutput.innerText = "You typed: " + searchBox.value
}
searchBox.addEventListener("keyup", debounce(showSearchText, 800))














