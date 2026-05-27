// 1. FUNCTION DECLARATION
function welcomeUser(username) {
 return `Welcome back, ${username}!`
}
function calculateGST(amount) {
 return amount * 0.18
}
function checkLogin(isLoggedIn) {
 return isLoggedIn ? "Dashboard" : "Login Page"
}

//2. FUNCTION EXPRESSION 
const addToCart = function(cart, item) {
 cart.push(item)
 return cart
}
const removeFromCart = function(cart, item) {
 return cart.filter(i => i !== item)
}
const getTotal = function(prices) {
 return prices.reduce((sum, p) => sum + p, 0)
}

//3. ARROW FUNCTIONS
const formatPrice = price => `₹${price}`
const applyDiscount = (price, discount) => price - (price * discount / 100)
const getUsername = user => user.name

//4. DEFAULT PARAMETERS 
function createUser(name = "Guest", role = "user") {
 return { name, role }
}
function bookTicket(type = "standard") {
 return `Ticket booked: ${type}`
}
function sendMessage(msg = "Hello!") {
 return msg
}

//5. CLOSURES
function orderCounter() {
 let count = 0
 return function() {
   return `Order #${++count}`
 }
}
function wallet(initialBalance) {
 let balance = initialBalance
 return {
   deposit: amt => balance += amt,
   getBalance: () => balance
 }
}
function userSession(user) {
 return () => `Active user: ${user}`
}

//6. CALLBACK FUNCTIONS 
function fetchData(callback) {
 setTimeout(() => {
   callback("User data loaded")
 }, 500)
}
function processPayment(amount, callback) {
 callback(`Payment of ₹${amount} successful`)
}
function downloadFile(callback) {
 callback("File downloaded")
}

// 7. RECURSION 
function countDown(n) {
 if (n === 0) return "Done"
 return n + "..." + countDown(n - 1)
}
function totalCartValue(cart) {
 if (cart.length === 0) return 0
 return cart[0] + totalCartValue(cart.slice(1))
}
function retryOperation(attempt) {
 if (attempt === 0) return "Failed"
 return retryOperation(attempt - 1)
}

// 8. HIGHER-ORDER FUNCTIONS 
function authenticate(user, action) {
 if (user === "admin") return action()
 return "Access denied"
}
function logger(fn) {
 return function(...args) {
   console.log("Logging...")
   return fn(...args)
 }
}
function filterProducts(products, fn) {
 return products.filter(fn)
}

// 9. OBJECT METHODS 
const bankAccount = {
 balance: 1000,
 deposit(amount) { this.balance += amount},
 withdraw(amount) { this.balance -= amount },
 getBalance() { return this.balance }
}
const userProfile = {
 name: "Rahul",
 login() { return `${this.name} logged in`},
 logout() { return `${this.name} logged out`}
}
const car = {
 brand: "Tesla",
 start() { return `${this.brand} started`},
 drive() { return `${this.brand} is driving`}
}

// 10. ASYNC FUNCTIONS (API calls)
async function getUsers() {
 return ["User1", "User2"]
}
async function getOrders() {
 return ["Order1", "Order2"]
}
async function getProducts() {
 return ["Product1", "Product2"]
}

// 11. IIFE 
(function() {
 console.log("App initialized")
})()


// 12. ANONYMOUS FUNCTIONS 
setTimeout(function() {
 console.log("Notification shown")
}, 1000)
setTimeout(function() {
 console.log("Session expired")
}, 1500)
setTimeout(function() {
 console.log("Auto logout")
}, 2000)

// USAGE 
// Declaration
console.log(welcomeUser("Rahul"))
console.log("GST:", calculateGST(1000))
console.log(checkLogin(true))

// Expression
let cart = []
cart = addToCart(cart, "Phone")
cart = addToCart(cart, "Laptop")
console.log(cart)
console.log(removeFromCart(cart, "Phone"))
console.log("Total:", getTotal([100, 200, 300]))
     
// Arrow
console.log(formatPrice(999))
console.log(applyDiscount(1000, 10))
console.log(getUsername({ name: "Amit" }))

// Default Params
console.log(createUser())
console.log(bookTicket("premium"))
console.log(sendMessage())

// Closures
const order = orderCounter()
console.log(order(), order())
const myWallet = wallet(500)
myWallet.deposit(200)
console.log("Balance:", myWallet.getBalance())
console.log(userSession("Rahul")())

// Callbacks
fetchData(data => console.log(data))
processPayment(500, msg => console.log(msg))
downloadFile(msg => console.log(msg))

// Recursion
console.log(countDown(3))
console.log("Cart total:", totalCartValue([100, 200, 300]))
console.log(retryOperation(3))

// Higher-order
console.log(authenticate("admin", () => "Access granted"))
const loggedAdd = logger((a, b) => a + b)
console.log(loggedAdd(2, 3))
console.log(filterProducts([100, 200, 300], p => p > 150))

// Object Methods
bankAccount.deposit(500);1` `  

console.log("Balance:", bankAccount.getBalance())
console.log(userProfile.login()) 
console.log(car.start())

// Async
getUsers().then(console.log)
getOrders().then(console.log)
getProducts().then(console.log)      










   


             



 
     





  
 

