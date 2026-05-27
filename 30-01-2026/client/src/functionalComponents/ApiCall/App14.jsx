import React, { useEffect, useState } from "react"

 function App14() {
 const [posts, setPosts] = useState([])   
 const [loading, setLoading] = useState(true) 
 const [error, setError] = useState(null) 
 
 useEffect(() => {
 
   fetch("https://jsonplaceholder.typicode.com/posts")
     
   .then((response) => {
       if (!response.ok) {
         throw new Error("Network response was not ok")
       } 
       return response.json() 
     })
     .then((data) => {
       setPosts(data)   
       setLoading(false)  
     })
     .catch((error) => {
       setError(error.message)
       setLoading(false)
     })
 }, [])

 if (loading) return <h2>Loading...</h2>
 if (error) return <h2>Error: {error}</h2>  
 return ( 

<div>
<h1>Posts List</h1>
     {posts.slice(0, 5).map((post) => (
<div key={post.id}>
<h3>{post.title}</h3>
<p>{post.body}</p>
</div>
     ))}
</div>
 
)
}
export default App14






