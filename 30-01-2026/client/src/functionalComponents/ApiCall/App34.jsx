import React, { useEffect, useState } from "react"
// import axios from "axios"

function App34() {
 const [file, setFile] = useState(null)

 // 1 HEAD Request
 const headRequest = async () => {
   const response = await fetch(
     "https://jsonplaceholder.typicode.com/posts",
     { method: "HEAD" }
   )
   console.log("HEAD Status:", response.status)
   console.log("Content-Type:", response.headers.get("Content-Type"))
 }

 // 2 OPTIONS Request
 const optionsRequest = async () => {1
   const response = await fetch(  
     "https://jsonplaceholder.typicode.com/posts",
     { method: "OPTIONS" }
   )
   console.log("Allowed Methods:", response.headers.get("Allow"))
 }
 
 // 3 File Upload (Example)
 const uploadFile = async () => {
   if (!file) {
     alert("Please select a file")  
     return
   }
   const formData = new FormData()
   formData.append("file", file)
   const response = await fetch("https://example.com/upload", {
     method: "POST",
     body: formData,
   })
   console.log("File Upload Response:", response)
 }

 // 4 Authorization Token Example
 const authRequest = async () => {
   const token = "your_jwt_token_here"
   const response = await fetch("https://example.com/protected", {
     method: "GET",
     headers: {
       Authorization: `Bearer ${token}`,
       "Content-Type": "application/json",
     },
   })
   const data = await response.json()
   console.log("Secure Data:", data)
 }

 // 5 Axios TRACE Example
 const axiosTrace = async () => {
   try {
     const response = await axios.request({
       url: "https://jsonplaceholder.typicode.com/posts",
       method: "TRACE",
     })
     console.log("Axios TRACE:", response.data)
   } catch (error) {
     console.log("TRACE not supported:", error.message)
   }
 }

 // 6 Abort / Cancel Request Example
 const abortExample = () => {
   const controller = new AbortController()
   fetch("https://jsonplaceholder.typicode.com/posts", {
     signal: controller.signal,
   })
     .then((res) => res.json())
     .then((data) => console.log("Abort Data:", data))
     .catch((err) => console.log("Request Cancelled"))
   setTimeout(() => {
     controller.abort()
   }, 1000) // Cancel after 1 second
 }

 return (

<div style={{ padding: "20px" }}>
<h2>All API Call Examples</h2>
<button onClick={headRequest}>HEAD Request</button>
<br /><br />
<button onClick={optionsRequest}>OPTIONS Request</button>
<br /><br />
<input type="file" onChange={(e) => setFile(e.target.files[0])} />
<button onClick={uploadFile}>Upload File</button>
<br /><br />
<button onClick={authRequest}>Authorization Request</button>
<br /><br />
<button onClick={axiosTrace}>Axios TRACE</button>
<br /><br />
<button onClick={abortExample}>Abort Request</button>
</div>

 )
}
export default App34

























