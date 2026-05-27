// Function to update the UI based on whether the token exists
   function updateUI() {
   const statusText = document.getElementById('status-text')
   const buttonContainer = document.getElementById('button-container')
   
   // Check local storage for 'auth_token' as requested in the audio
   const token = localStorage.getItem('auth_token')
   if (token) {
       // If token exists: Change text to "Hello User" and show Logout button
       statusText.innerText = "Hello User"
       buttonContainer.innerHTML = '<button onclick="handleLogout()">Logout</button>'
   } else {
       // If token doesn't exist: Change text to "Please Login" and show Login button
       statusText.innerText = "Please Press The Below Login Button"
       buttonContainer.innerHTML = '<button onclick="handleLogin()">Login</button>'
   }
}
// Function to handle the Login action
function handleLogin() {
   // Store a dummy token with the key 'auth_token'
   const dummyToken = "abc123xyz_session_token"
   localStorage.setItem('auth_token', dummyToken)
   // Refresh the UI to reflect the logged-in state
   updateUI()
}
// Function to handle the Logout action
function handleLogout() {
   // Remove the 'auth_token' from local storage
   localStorage.removeItem('auth_token')
   // Refresh the UI to reflect the logged-out state (returns to "Please Login")
   updateUI()
}
// Run the check immediately when the page loads
window.onload = updateUI




//1. ALERT – 3 EXAMPLES
function alertExamples() {
alert("Example 1: Simple Alert")
let name = "Mallikarjun"
alert("Example 2: Hello " + name)
let a = 5, b = 10
alert("Example 3: Sum = " + (a + b))

}


//2. DOCUMENT.WRITE – 3 EXAMPLES
function documentWriteExamples() {
document.write("<h3>Document.write Examples</h3>")
document.write("<p>Example 1: Welcome to JavaScript</p>")
let city = "Pune"
document.write("<p>Example 2: City is " + city + "</p>")
document.write("<p>Example 3: 6 × 3 = " + (6 * 3) + "</p>")

}


//3. PROMPT – 3 EXAMPLES
function promptExamples() {
let name = prompt("Example 1: Enter your name")
alert("Hello " + name)
let age = prompt("Example 2: Enter your age")
alert("Your age is " + age)
let num = prompt("Example 3: Enter a number")
alert("Square = " + (num * num))

}



//4. BOM – 3 EXAMPLES
function bomExamples() {
alert("Example 1: Window Alert")
alert("Example 2: Screen Width = " + screen.width)
alert("Example 3: Current URL = " + location.href)

}



//5. parseInt & parseFloat – 3 EXAMPLES EACH
function parseExamples() {

// parseInt
let i1 = parseInt("12.56")
let i2 = parseInt("45px")
let i3 = parseInt("100")
alert(
"parseInt Examples:\n" +
"12.56 → " + i1 + "\n" +
"45px → " + i2 + "\n" +
"100 → " + i3

    )

// parseFloat
let f1 = parseFloat("12.56")
let f2 = parseFloat("45.78kg")
let f3 = parseFloat("99.99")
alert(
"parseFloat Examples:\n" +
"12.56 → " + f1 + "\n" +
"45.78kg → " + f2 + "\n" +
"99.99 → " + f3
 )

}























