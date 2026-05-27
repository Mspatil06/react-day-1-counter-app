//APL CALLS

//GET-->Fetching the data
//POST-->To delete the data
//PUT-->it changes the entire record
//PATCH-->Updates only partial data
//DELETE-->to delete the data

//Fe--> API (get)-->BE (Routers, middleware, controllers)

let data= {
    name:"Mallikarjun"

}
fetch("https://jsonplaceholder.typicode.com/users")

.then((data)=>{
    return data.json()
// console.log(data)
})

.then((d)=>{
    data=d
    console.log(d)
})


.catch((e)=>{
    console.log(e)
})


console.log(data)



// DOM Element Selection
const displayArea = document.getElementById('user-display')
const getDataBtn = document.getElementById('get-data-btn')
const clearBtn = document.getElementById('clear-btn')


async function fetchUserData() {
   const url = 'https://jsonplaceholder.typicode.com/users'// This stores the address of the API(JSONPlaceholder),which provides dummy user data for testing
   try {
       const response = await fetch(url)
       const users = await response.json()
       
       // Loop through the data to create elements dynamically
       users.forEach(user => {
           
        // Create a new div element for each user record
           const card = document.createElement('div')
          
           // Extracting specific fields: Name, Email, Mobile, and Geo Lat/Lng
           card.innerHTML = `
<hr>
<h3>${user.name}</h3>
<p>Email: ${user.email}</p>
<p>Mobile: ${user.phone}</p>
<p>Location: Lat ${user.address.geo.lat}, Lng ${user.address.geo.lng}</p>
           `
           // Append the newly created element to the UI
           displayArea.appendChild(card)
       })
   } catch (error) {
       console.error('Error fetching data:', error)
   }
}

//  Clears all displayed data from the UI.

function clearData() {
   displayArea.innerHTML = '' // Erases all records from the container
}

// Event Listeners for the buttons
getDataBtn.addEventListener('click', fetchUserData)
clearBtn.addEventListener('click', clearData)





















