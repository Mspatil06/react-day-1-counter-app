import React, { useEffect, useState } from "react"

function App64() {
 const [file, setFile] = useState(null)
 const [data, setData] = useState(null)

 // 1 API with Cookies (credentials)
 const cookieExample = async () => {
   const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
     method: "GET",
     credentials: "include", 
   })
   const result = await response.json()
   console.log("Cookie API:", result)
   setData(result)
 }

 // 2 FormData (Text + File Together)                      
 const formDataExample = async () => {
   const formData = new FormData()
   formData.append("username", "Mallikarjun")
   formData.append("profilePic", file)
   const response = await fetch("https://example.com/upload", {
     method: "POST",
     body: formData,
   })
   console.log("FormData Sent")
 }

 // 3 Promise.race (Fastest API Wins)
 const raceExample = async () => {                                    
   const fastest = await Promise.race([
     fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json()),
     fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json())
   ])
   console.log("Fastest Response:", fastest)
   setData(fastest)
 }

 // 4 Polling API (Call every 5 seconds)
 useEffect(() => {
   const interval = setInterval(() => {
     fetch("https://jsonplaceholder.typicode.com/comments/1")
       .then(res => res.json())
       .then(data => console.log("Polling Data:", data))
   }, 5000)
   return () => clearInterval(interval)
 }, [])
 return (

<div style={{ padding: "20px" }}>
<h2>New API Call Examples</h2>
<button onClick={cookieExample}>API with Cookies</button>
<br /><br />
<input type="file" onChange={(e) => setFile(e.target.files[0])} />
<button onClick={formDataExample}>Send FormData</button>
<br /><br />
<button onClick={raceExample}>Promise.race Example</button>
<br /><br />
     {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
</div>
 )
}
export default App64













