const addBtn = document.getElementById('addBtn')
const taskInput = document.getElementById('taskInput')
const taskList = document.getElementById('taskList')
let totalTasks = 0
function createTaskElement(taskText) {
 const li = document.createElement('li')
 const textSpan = document.createElement('span')
 textSpan.textContent = taskText
 const deleteBtn = document.createElement('button')
 deleteBtn.textContent = 'Delete'
 deleteBtn.style.marginLeft = '10px'
 deleteBtn.style.background = 'red'
 deleteBtn.style.color = 'white'
 deleteBtn.style.border = 'none'
 deleteBtn.style.padding = '5px 8px'
 deleteBtn.style.cursor = 'pointer'
 deleteBtn.style.borderRadius = '4px'
 li.appendChild(textSpan)
 li.appendChild(deleteBtn)
 addDeleteFeature(deleteBtn, li)
 addCompleteFeature(li)
 return li
}
function addDeleteFeature(button, taskItem) {
 button.addEventListener('click', function () {
   taskItem.remove()
   totalTasks--
   updateTaskCounter()
   checkEmptyList()
 })
}
function addCompleteFeature(taskItem) {
 taskItem.addEventListener('click', function (event) {
   if (event.target.tagName === 'BUTTON') {
     return
   }
   if (taskItem.style.textDecoration === 'line-through') {
     taskItem.style.textDecoration = 'none'
     taskItem.style.opacity = '1'
   } else {
     taskItem.style.textDecoration = 'line-through'
     taskItem.style.opacity = '0.6'
   }
 })
}
function updateTaskCounter() {
 let counter = document.getElementById('taskCounter')
 if (!counter) {
   counter = document.createElement('p')
counter.id = 'taskCounter'
   document.querySelector('.container').appendChild(counter)
 }
 counter.textContent = 'Total Tasks: ' + totalTasks
}
function checkEmptyList() {
 const allTasks = taskList.querySelectorAll('li')
 let emptyMessage = document.getElementById('emptyMessage')
 if (allTasks.length === 0) {
   if (!emptyMessage) {
     emptyMessage = document.createElement('p')
emptyMessage.id = 'emptyMessage'
     emptyMessage.textContent = 'No tasks available'
     emptyMessage.style.textAlign = 'center'
     emptyMessage.style.color = 'gray'
     document.querySelector('.container').appendChild(emptyMessage)
   }
 } else {
   if (emptyMessage) {
     emptyMessage.remove()
   }  
 }        
}
function clearInput() {
 taskInput.value = ''
}     
function focusInput() {
 taskInput.focus()   
}
function validateInput(value) {
 if (value === '') {
   return false
 }
 return true
}
function addTask() {
 const taskText = taskInput.value.trim()
 const isValid = validateInput(taskText)
 if (!isValid) {
   alert('Please enter a task')
   return
 }
 const taskElement = createTaskElement(taskText)
 taskList.appendChild(taskElement)
 totalTasks++
 updateTaskCounter()
 clearInput()
 focusInput()
 checkEmptyList()
}
addBtn.addEventListener('click', function () {
 addTask()
})
taskInput.addEventListener('keypress', function (event) {
 if (event.key === 'Enter') {
   addTask()
 }
})
window.addEventListener('load', function () {
 updateTaskCounter()
 checkEmptyList()
 focusInput()
})
document.body.addEventListener('keydown', function (event) {
 if (event.key === 'Escape') {
   clearInput()
 }
})
function addSampleTasks() {
 const sampleTasks = [
   'Learn JavaScript',
   'Practice DOM',
   'Build a project'
 ]
 sampleTasks.forEach(function (task) {
   const taskElement = createTaskElement(task)
   taskList.appendChild(taskElement)
   totalTasks++
 })
 updateTaskCounter()
 checkEmptyList()
}
addSampleTasks()
function randomBackground() {
 const colors = [
   '#f4f4f4',
   '#e3f2fd',
   '#fff3e0',
   '#fce4ec',
   '#e8f5e9'
 ]
 const randomIndex = Math.floor(Math.random() * colors.length)
 document.body.style.background = colors[randomIndex]
}
setInterval(function () {
 randomBackground()
}, 5000)

