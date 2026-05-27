function showMessage(text, type) {
 const messageBox = document.getElementById('message')
 messageBox.textContent = text
 messageBox.className = 'message'
 if (type === 'success') {
   messageBox.classList.add('success')
 } else {
   messageBox.classList.add('error')
 }
}
function validateName(name) {
 if (name.trim() === '') {
   throw new Error('Name is required')
 }
 if (name.length < 3) {
   throw new Error('Name must be at least 3 characters')
 }
 const hasNumber = /\d/.test(name)
 if (hasNumber) {
   throw new Error('Name should not contain numbers')
 }
 return true
}
function validateEmail(email) {
 if (email.trim() === '') {
   throw new Error('Email is required')
 }
 const emailPattern =
   /^[^\s@]+@[^\s@]+\.[^\s@]+$/
 if (!emailPattern.test(email)) {
   throw new Error('Invalid email format')
 }
 return true
}
function validatePassword(password) {
 if (password.trim() === '') {
   throw new Error('Password cannot be empty')
 }
 if (password.length < 8) {
   throw new Error('Password must be 8 characters long')
 }
 const hasUpperCase = /[A-Z]/.test(password)
 const hasLowerCase = /[a-z]/.test(password)
 const hasNumber = /[0-9]/.test(password)
 if (!hasUpperCase) {
   throw new Error('Password needs one uppercase letter')
 }
 if (!hasLowerCase) {
   throw new Error('Password needs one lowercase letter')
 }
 if (!hasNumber) {
   throw new Error('Password needs one number')
 }
 return true
}
function validateAge(age) {
 if (age.trim() === '') {
   throw new Error('Age is required')
 }
 const convertedAge = Number(age)
 if (isNaN(convertedAge)) {
   throw new Error('Age must be a valid number')
 }
 if (convertedAge < 18) {
   throw new Error('You must be at least 18 years old')
 }
 if (convertedAge > 100) {
   throw new Error('Please enter a realistic age')
 }
 return true
}
function saveUserData(userData) {
 try {
   const users =
     JSON.parse(localStorage.getItem('users')) || []
   users.push(userData)
   localStorage.setItem(
     'users',
     JSON.stringify(users)
   )
   return true
 } catch (storageError) {
   throw new Error('Failed to save user data')
 }
}
function clearInputs() {
 document.getElementById('name').value = ''
 document.getElementById('email').value = ''
 document.getElementById('password').value = ''
 document.getElementById('age').value = ''
}
function registerUser() {
 const name =
   document.getElementById('name').value
 const email =
   document.getElementById('email').value
 const password =
   document.getElementById('password').value
 const age =
   document.getElementById('age').value
 try {
   validateName(name)
   validateEmail(email)
   validatePassword(password)
   validateAge(age)
   const userData = {
     name: name,
     email: email,
     age: age,
     createdAt: new Date().toLocaleString()
   }
   saveUserData(userData)
   showMessage(
     'Account created successfully',
     'success'
   )
   console.log('User registered')
   clearInputs()
 } catch (error) {
   console.error(error)
   showMessage(error.message, 'error')
 } finally {
   console.log('Registration process completed')
 }
}
window.onload = function () {
 console.log('Application started')
}