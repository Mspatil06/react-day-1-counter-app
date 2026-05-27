//web storage
//in this the data will be stored in the form of object
//key value pairs 
//setitem:-> to store the data
//getitem;-> to retrive thr data
//removeitem:-> to remove the data

//local and session
localStorage.setItem("name","Mallikarjun")

console.log(localStorage.getItem("name"))

localStorage.getItem("role","lead")

console.log(localStorage.getItem("role"))

localStorage.removeItem("role")

console.log(localStorage.getItem("role"))

//session storage
sessionStorage.setItem("name","Mallikarjun")
sessionStorage.setItem("role","need")

console.log(sessionStorage.getItem("name"))
console.log(sessionStorage.getItem("role"))

sessionStorage.clear()

console.log(sessionStorage.getItem("role"))
console.log(sessionStorage.getItem("name"))



const authContainer = document.getElementById('auth-container')
function renderUI() {
const token = localStorage.getItem('auth_token')

    if (token) {

     authContainer.innerHTML = `
<h1>Hello User</h1>
<button id="logout-btn">Logout</button>

        `
document.getElementById('logout-btn').addEventListener('click', logout)

    } else {

      authContainer.innerHTML = `
<h1>Please Login</h1>
<button id="login-btn">Login</button>

        `
document.getElementById('login-btn').addEventListener('click', login)

    }

}


function login() {


    localStorage.setItem('auth_token', 'dummy-token-123')

    renderUI()

}


function logout() {


    localStorage.removeItem('auth_token')

    renderUI()

}


renderUI()
 





















