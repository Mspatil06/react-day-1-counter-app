// Click Event
const clickBtn = document.getElementById("clickBtn");
const clickText = document.getElementById("clickText");
clickBtn.addEventListener("click", function () {
   clickText.innerText = "Button Clicked";
});

// Double Click Event
const dblBtn = document.getElementById("dblBtn");
const dblText = document.getElementById("dblText");
dblBtn.addEventListener("dblclick", function () {
   dblText.innerText = "Button Double Clicked";
});

// Mouse Over Event
const box = document.getElementById("box");0-  
box.addEventListener("mouseover", function () {
   box.style.backgroundColor = "green";
}); 

// Mouse Out Event
box.addEventListener("mouseout", function () { 
   box.style.backgroundColor = "blue";  
});
 
// Keydown Event
const inputBox = document.getElementById("inputBox");
const keyText = document.getElementById("keyText");
inputBox.addEventListener("keydown", function (event) {
   keyText.innerText = "Key Pressed: " + event.key;
});

// Keyup Event
inputBox.addEventListener("keyup", function () {
   console.log("Key Released");
});

// Input Event
inputBox.addEventListener("input", function () {
   console.log(inputBox.value);
});

// Focus Event
inputBox.addEventListener("focus", function () {
   inputBox.style.backgroundColor = "yellow";
});

// Blur Event
inputBox.addEventListener("blur", function () {
   inputBox.style.backgroundColor = "white";
});

// Change Event
const course = document.getElementById("course");
const courseText = document.getElementById("courseText");
course.addEventListener("change", function () {
   courseText.innerText = "Selected Course: " + course.value;
});

// Submit Event
const form = document.getElementById("myForm");
form.addEventListener("submit", function (event) {
   event.preventDefault();
   alert("Form Submitted");
});

// Counter Project
let count = 0;
const countValue = document.getElementById("count"); 
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

increaseBtn.addEventListener("click", function () {
   count++;
   countValue.innerText = count;
});

decreaseBtn.addEventListener("click", function () {
   count--;
   countValue.innerText = count;
});

// Event Delegation
const list = document.getElementById("list");
list.addEventListener("click", function (event) {
   console.log("You clicked:", event.target.innerText);
});