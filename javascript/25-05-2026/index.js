const taskInput = document.getElementById('taskInput')
const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')
const taskCount = document.getElementById('taskCount')
const filterButtons = document.querySelectorAll('.filter-btn')
let tasks = []
function updateTaskCount() {
 const pendingTasks = tasks.filter(task => !task.completed)
 const total = pendingTasks.length
 if (total === 1) {
   taskCount.textContent = '1 task remaining'
 } else {
   taskCount.textContent = `${total} tasks remaining`
 }
}
function saveTasks() {
 localStorage.setItem('tasks', JSON.stringify(tasks))
}
function loadTasks() {
 const saved = localStorage.getItem('tasks')
 if (saved) {
   tasks = JSON.parse(saved)
   renderTasks('all')
 }
}
function createTaskElement(task, index) {
 const li = document.createElement('li')
 li.className = 'task-item'
 if (task.completed) {
   li.classList.add('done')
 }
 const leftSection = document.createElement('div')
 leftSection.className = 'left'
 const checkbox = document.createElement('input')
 checkbox.type = 'checkbox'
 checkbox.checked = task.completed
 const text = document.createElement('span')
 text.textContent = task.text
 leftSection.appendChild(checkbox)
 leftSection.appendChild(text)
 const actions = document.createElement('div')
 actions.className = 'actions'
 const editBtn = document.createElement('button')
 editBtn.textContent = 'Edit'
 const deleteBtn = document.createElement('button')
 deleteBtn.textContent = 'Delete'
 actions.appendChild(editBtn)
 actions.appendChild(deleteBtn)
 li.appendChild(leftSection)
 li.appendChild(actions)
 checkbox.addEventListener('change', () => {
   tasks[index].completed = checkbox.checked
   saveTasks()
   renderTasks(getActiveFilter())
 })
 deleteBtn.addEventListener('click', () => {
   tasks.splice(index, 1)
   saveTasks()
   renderTasks(getActiveFilter())
 })
 editBtn.addEventListener('click', () => {
   const updatedText = prompt('Edit your task', task.text)
   if (updatedText === null) {
     return
   }
   const cleaned = updatedText.trim()
   if (cleaned.length === 0) {
     alert('Task cannot be empty')
     return
   }
   tasks[index].text = cleaned
   saveTasks()
   renderTasks(getActiveFilter())
 })
 return li
}
function renderTasks(filterType) {
 taskList.innerHTML = ''
 let filteredTasks = []
 if (filterType === 'completed') {
   filteredTasks = tasks.filter(task => task.completed)
 } else if (filterType === 'pending') {
   filteredTasks = tasks.filter(task => !task.completed)
 } else {
   filteredTasks = tasks
 }
 filteredTasks.forEach(task => {
   const realIndex = tasks.indexOf(task)
   const element = createTaskElement(task, realIndex)
   taskList.appendChild(element)
 })
 updateTaskCount()
}
function getActiveFilter() {
 const activeButton = document.querySelector('.filter-btn.active')
 return activeButton.dataset.type
}
addBtn.addEventListener('click', () => {
 const value = taskInput.value.trim()
 if (value.length === 0) {
   alert('Please enter a task')
   return
 }
 const newTask = {
   text: value,
   completed: false
 }
 tasks.push(newTask)
 taskInput.value = ''
 saveTasks()
 renderTasks(getActiveFilter())
})
taskInput.addEventListener('keypress', event => {
 if (event.key === 'Enter') {
   addBtn.click()
 }
})
filterButtons.forEach(button => {
 button.addEventListener('click', () => {
   filterButtons.forEach(btn => {
     btn.classList.remove('active')
   })
   button.classList.add('active')
   const type = button.dataset.type
   renderTasks(type)
 })
})
loadTasks()
updateTaskCount()