// Selecting elements
const app = document.getElementById("app")
const header = document.createElement("h1")
header.textContent = "Complete DOM Demo"
app.appendChild(header)

// Styling
header.style.color = "purple"
header.style.textAlign = "center"

// Create container
const container = document.createElement("div")
container.id = "container"
app.appendChild(container)

// Create list
const list = document.createElement("ul")
container.appendChild(list)

// Add initial items
for (let i = 1; i <= 5; i++) {
 const li = document.createElement("li")
 li.textContent = "Item " + i
 li.className = "list-item"
 list.appendChild(li)
}

// Select all list items
const items = document.querySelectorAll(".list-item")

// Style list items
items.forEach(item => {
 item.style.padding = "5px"
 item.style.cursor = "pointer"
})

// Click event on list
list.addEventListener("click", function(e) {
 if (e.target.tagName === "LI") {
   e.target.style.backgroundColor = "lightblue"
   e.target.textContent = e.target.textContent + " clicked"
 }
})

// Create button
const addButton = document.createElement("button")
addButton.textContent = "Add Item"
container.appendChild(addButton)

// Add item on click
addButton.addEventListener("click", function() {
 const newLi = document.createElement("li")
 newLi.textContent = "New Item"
 list.appendChild(newLi)
})

// Remove last item
const removeButton = document.createElement("button")
removeButton.textContent = "Remove Last"
container.appendChild(removeButton)
removeButton.addEventListener("click", function() {
 if (list.lastChild) {
   list.removeChild(list.lastChild)
 }
})

// Input field
const input = document.createElement("input")
input.placeholder = "Type something"
container.appendChild(input)

// Show input value
const showText = document.createElement("p")
container.appendChild(showText)
input.addEventListener("input", function() {
 showText.textContent = input.value
})

// Attribute handling
input.setAttribute("type", "text")
input.setAttribute("id", "textInput")

// Form example
const form = document.createElement("form")
container.appendChild(form)
const nameInput = document.createElement("input")
nameInput.placeholder = "Enter name"
form.appendChild(nameInput)
const submitBtn = document.createElement("button")
submitBtn.textContent = "Submit"
form.appendChild(submitBtn)
form.addEventListener("submit", function(e) {
 e.preventDefault()
 alert("Hello " + nameInput.value)
})

// DOM traversal
const firstItem = list.firstElementChild
const lastItem = list.lastElementChild
if (firstItem) {
 firstItem.style.fontWeight = "bold"
}
if (lastItem) {
 lastItem.style.color = "red"
}

// Create multiple divs
for (let i = 0; i < 3; i++) {
 const box = document.createElement("div")
 box.textContent = "Box " + (i + 1)
 box.style.border = "1px solid black"
 box.style.margin = "5px"
 box.style.padding = "10px"
 container.appendChild(box)
}

// Toggle class
const toggleBtn = document.createElement("button")
toggleBtn.textContent = "Toggle Theme"
container.appendChild(toggleBtn)
toggleBtn.addEventListener("click", function() {
 document.body.classList.toggle("dark")
})

// Timer example
const timerText = document.createElement("p")
container.appendChild(timerText)
let count = 0
setInterval(function() {
 count++
 timerText.textContent = "Seconds: " + count
}, 1000)

// Create image
const img = document.createElement("img")
img.src = "https://via.placeholder.com/100"
container.appendChild(img)

// Change image on click
img.addEventListener("click", function() {
 img.src = "https://via.placeholder.com/150"
})

// Keyboard event
document.addEventListener("keydown", function(e) {
 console.log("Key pressed:", e.key)
})

// Mouse event
document.addEventListener("mousemove", function(e) {
 header.textContent = "X: " + e.clientX + " Y: " + e.clientY
})

// Clone node
const cloneBtn = document.createElement("button")
cloneBtn.textContent = "Clone List"
container.appendChild(cloneBtn)
cloneBtn.addEventListener("click", function() {
 const clonedList = list.cloneNode(true)
 container.appendChild(clonedList)
})

// Replace element
const replaceBtn = document.createElement("button")
replaceBtn.textContent = "Replace Header"
container.appendChild(replaceBtn)
replaceBtn.addEventListener("click", function() {
 const newHeader = document.createElement("h2")
 newHeader.textContent = "Header Replaced"
 app.replaceChild(newHeader, header)
})

// Scroll event
window.addEventListener("scroll", function() {
 console.log("Scrolling...")
})

// Focus and blur
input.addEventListener("focus", function() {
 input.style.backgroundColor = "lightyellow"
})
input.addEventListener("blur", function() {
 input.style.backgroundColor = "white"
})

// Dataset example
container.dataset.role = "main-container"

// Insert before
const firstBox = container.querySelector("div")
if (firstBox) {
 const newText = document.createElement("p")
 newText.textContent = "Inserted before first box"
 container.insertBefore(newText, firstBox)
}

// Remove all children button
const clearBtn = document.createElement("button")
clearBtn.textContent = "Clear List"
container.appendChild(clearBtn)
clearBtn.addEventListener("click", function() {
 while (list.firstChild) {
   list.removeChild(list.firstChild)
 }
})