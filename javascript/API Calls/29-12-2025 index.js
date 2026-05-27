let displayArea = document.getElementById('user-display')
let getDataBtn = document.getElementById('get-data-btn')
let clearBtn = document.getElementById('clear-btn')

async function fetchUserData() {
 let url = 'https://jsonplaceholder.typicode.com/users'
 try {
   let response = await fetch(url)
   let users = await response.json()
   
   // Hide clear button after fetching data
   clearBtn.style.display = 'none'
   users.forEach(function (user) {
     let card = document.createElement('div')
     card.className = 'card'
     card.innerHTML = `

     <h3>${user.name}</h3>
<p><b>Email:</b> ${user.email}</p>
<p><b>Mobile:</b> ${user.phone}</p>
<p><b>Location:</b> ${user.address.geo.lat}, ${user.address.geo.lng}</p>
     `
     displayArea.appendChild(card)
   })
 } catch (error) {
   console.log('Error fetching data:', error)
 }
}
function clearData() {
 displayArea.innerHTML = ''
 clearBtn.style.display = 'inline-block'
}
getDataBtn.addEventListener('click', fetchUserData)
clearBtn.addEventListener('click', clearData)























