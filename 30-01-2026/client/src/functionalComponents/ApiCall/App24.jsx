import React from "react"

function App24() {
 
    // GET
 const handleGet = async () => {
   try {
     const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
     const data = await response.json()
     console.log("GET:", data)
   } catch (error) {
     console.log("Error:", error)
   }
 }

 // POST
 const handlePost = async () => {
   try {
     const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
       method: "POST",
       headers: {
         "Content-Type": "application/json"
       },
       body: JSON.stringify({
         title: "New Post",
         body: "This is a new post",
         userId: 1
       })
     })
     const data = await response.json()
     console.log("POST:", data)
   } catch (error) {
     console.log("Error:", error)
   }
 }

 //  PUT
 const handlePut = async () => {
   try {
     const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
       method: "PUT",
       headers: {
         "Content-Type": "application/json"
       },
       body: JSON.stringify({
         id: 1,
         title: "Updated Title",
         body: "Updated body",
         userId: 1
       })
     })
     const data = await response.json()
     console.log("PUT:", data)
   } catch (error) {
     console.log("Error:", error)
   }
 }

 //  PATCH
 const handlePatch = async () => {
   try {
     const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
       method: "PATCH",
       headers: {
         "Content-Type": "application/json"
       },
       body: JSON.stringify({
         title: "Partially Updated Title"
       })
     })
     const data = await response.json()
     console.log("PATCH:", data)
   } catch (error) {
     console.log("Error:", error)
   }
 }

 //  DELETE
 const handleDelete = async () => {
   try {
     const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
       method: "DELETE"
     })
     console.log("DELETE Status:", response.status)
   } catch (error) {
     console.log("Error:", error)
   }
 }
 return (

<div style={{ padding: "20px" }}>
<h1>API Methods Example</h1>
<button onClick={handleGet}>GET</button>
<button onClick={handlePost}>POST</button>
<button onClick={handlePut}>PUT</button>
<button onClick={handlePatch}>PATCH</button>
<button onClick={handleDelete}>DELETE</button>
</div>

 )
}
export default App24



 






