const form = document.getElementById('loginForm')
const username = document.getElementById('username')
const password = document.getElementById('password')
const message = document.getElementById('message')

function showMessage(text, color) {
 message.innerText = text
 message.style.color = color
}

function clearMessage() {
 message.innerText = ''
}

function validateUsername(name) {
 if (!name) {  
   throw new Error('Username is required')
 }
 if (name.length < 4) {
   throw new Error('Username must be at least 4 characters')
 }
 if (name.includes(' ')) {
   throw new Error('Username should not contain spaces')
 }
 return true
}

function validatePassword(pass) {
 if (!pass) {
   throw new Error('Password is required')
 }
 if (pass.length < 6) {
   throw new Error('Password must be at least 6 characters')
 }
 let hasNumber = false
 for (let char of pass) {
   if (!isNaN(char) && char !== ' ') {
     hasNumber = true
   }
 }
 if (!hasNumber) {
   throw new Error('Password must contain a number')
 }
 return true
}

async function fakeLoginApi(name, pass) {
 return new Promise((resolve, reject) => {
   setTimeout(() => {
     const random = Math.floor(Math.random() * 10)
     if (random < 3) {
       reject(new Error('Network error occurred'))
       return
     }
     if (name === 'admin' && pass === 'admin123') {
       resolve({
         status: 200,
         user: name
       })
     } else {
       reject(new Error('Invalid username or password'))
     }
   }, 1200)
 })
}

async function handleLogin(event) {
 event.preventDefault()
 clearMessage()
 const name = username.value.trim()
 const pass = password.value.trim()
 try {
   validateUsername(name)
   validatePassword(pass)
   showMessage('Checking credentials...', 'blue')
   const result = await fakeLoginApi(name, pass)
   if (result.status === 200) {
     showMessage(`Welcome ${result.user}`, 'green')
   } else {
     showMessage('Unexpected response from server', 'orange')
   }
 } catch (error) {
   if (error instanceof TypeError) {
     showMessage('Type error detected', 'red')
   }
   else if (error.message.includes('Network')) {
     showMessage(error.message, 'darkred')
   }
   else {
     showMessage(error.message, 'red')
   }
 } finally {
   console.log('Login process completed')
 }
}

form.addEventListener('submit', handleLogin)
window.addEventListener('error', function(event) {
 console.log('Global error caught')
 console.log(event.message)
})

window.addEventListener('offline', function() {
 showMessage('You are offline', 'brown')
})

window.addEventListener('online', function() {
 showMessage('Internet connection restored', 'green')
})