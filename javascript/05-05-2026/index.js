const url = "https://jsonplaceholder.typicode.com/users"
const list = document.getElementById("list")
const search = document.getElementById("search")
const reload = document.getElementById("reload")
const status = document.getElementById("status")
let allUsers = []
function setStatus(msg) {
 status.textContent = msg
}
function clearList() {
 list.innerHTML = ""
}
function makeCard(user) {
 const div = document.createElement("div")
 div.className = "card"
 const name = document.createElement("h3")
 name.textContent = user.name
 const email = document.createElement("p")
 email.textContent = "Email: " + user.email
 const city = document.createElement("p")
 city.textContent = "City: " + user.address.city
 const btn = document.createElement("button")
 btn.textContent = "details"
 btn.addEventListener("click", () => {
   showDetails(user.id)
 })
 div.appendChild(name)
 div.appendChild(email)
 div.appendChild(city)
 div.appendChild(btn)
 return div
}
function render(users) {
 clearList()
 if (!users.length) {
   setStatus("nothing found")
   return
 }
 setStatus("")
 users.forEach(u => {
   const el = makeCard(u)
   list.appendChild(el)
 })
}
async function loadUsers() {
 setStatus("loading...")
 try {
   const res = await fetch(url)
   if (!res.ok) {
     throw new Error("bad response")
   }
   const data = await res.json()
   allUsers = data
   render(allUsers)
 } catch (err) {
   setStatus("something went wrong")
   console.error(err)
 }
}
function showDetails(id) {
 const user = allUsers.find(u => u.id === id)
 if (!user) {
   alert("user missing")
   return
 }
 const msg =
`Name: ${user.name}
Email: ${user.email}
Phone: ${user.phone}
Website: ${user.website}
Company: ${user.company.name}`
 alert(msg)
}
function filterUsers(text) {
 const t = text.toLowerCase()
 const result = allUsers.filter(u => {
   return u.name.toLowerCase().includes(t)
 })
 render(result)
}
// small debounce because why not
function debounce(fn, delay) {
 let timer
 return function(...args) {
   clearTimeout(timer)
   timer = setTimeout(() => {
     fn.apply(this, args)
   }, delay)
 }
}
const debouncedSearch = debounce((e) => {
 filterUsers(e.target.value)
}, 250)
search.addEventListener("input", debouncedSearch)
reload.addEventListener("click", () => {
 loadUsers()
})
// random extra: press "l" to log users
document.addEventListener("keydown", (e) => {
 if (e.key === "l") {
   console.log(allUsers)
 }
})
// another tiny helper
function init() {
 loadUsers()
}
// run
init()
// just keeping some spacing and extra lines to make it feel natural
// sometimes devs leave helpers like this
function sleep(ms) {
 return new Promise(r => setTimeout(r, ms))
}
async function fakeDelayExample() {
 await sleep(300)
 // nothing really here, just example
}
