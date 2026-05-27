let outputBox = document.querySelector('#output')
let loadBtn = document.querySelector('#loadBtn')
let resetBtn = document.querySelector('#resetBtn')

const apiEndpoint = 'https://jsonplaceholder.typicode.com/users'

async function loadUsers() {
 try {
   
   const response = await fetch(apiEndpoint)
   const users = await response.json()
   
   outputBox.innerHTML = ''
   users.forEach(user => {
     const card = document.createElement('div')
     card.className = 'card'
     card.innerHTML = `


<h3>${user.name}</h3>
<p><b>Email:</b> ${user.email}</p>
<p><b>Mobile:</b> ${user.phone}</p>
<p><b>Location:</b> ${user.address.geo.lat}, ${user.address.geo.lng}</p>
     `
     
     outputBox.appendChild(card)
   })
 } catch (err) {
   console.log('Fetch error:', err)
 }
}

function clearData() {
 outputBox.innerHTML = ''
 resetBtn.style.display = 'none'   //  Clear button disappears

}


loadBtn.addEventListener('click', loadUsers)
resetBtn.addEventListener('click', clearData)













