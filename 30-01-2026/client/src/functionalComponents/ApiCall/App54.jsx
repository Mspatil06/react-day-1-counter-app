import React, { useEffect, useState } from "react"

function App54() {

 const [search, setSearch] = useState("")
 const [posts, setPosts] = useState([])
 const [page, setPage] = useState(1)
 const [loading, setLoading] = useState(false)
 const [error, setError] = useState(null)

 // 1 Debouncing API Call (Search)
 useEffect(() => {
   const timer = setTimeout(() => {
     if (search) {
       fetch(`https://jsonplaceholder.typicode.com/posts?q=${search}`)
         .then(res => res.json())
         .then(data => setPosts(data))
     }
   }, 500)
   return () => clearTimeout(timer)
 }, [search])

 // 2 Pagination Example
 const fetchPage = async (pageNumber) => {
   setLoading(true)
   try {
     const res = await fetch(
       `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=5`
     )
     const data = await res.json()
     setPosts(data)
     setPage(pageNumber)
     setError(null)
   } catch (err) {
     setError("Failed to fetch page data")
   }
   setLoading(false)
 }

 // 3 Infinite Scroll Example
 const handleScroll = async () => {
   if (
     window.innerHeight + document.documentElement.scrollTop + 1 >=
     document.documentElement.scrollHeight
   ) {
     const nextPage = page + 1
     const res = await fetch(
       `https://jsonplaceholder.typicode.com/posts?_page=${nextPage}&_limit=5`
     )
     const data = await res.json()
     setPosts(prev => [...prev, ...data])
     setPage(nextPage)
   }
 }
 useEffect(() => {
   window.addEventListener("scroll", handleScroll)
   return () => window.removeEventListener("scroll", handleScroll)
 }, [page])

 // 4 Error Handling + Loading State (Initial Load)
 useEffect(() => {
   fetchPage(1)
 }, [])
 return (

<div style={{ padding: "20px" }}>
<h2>Advanced API Topics</h2>
<h3>1️⃣ Debouncing Search</h3>
<input
       type="text"
       placeholder="Search posts..."
       value={search}
       onChange={(e) => setSearch(e.target.value)}
     />
<h3>2️⃣ Pagination</h3>
<button onClick={() => fetchPage(page - 1)} disabled={page === 1}>
       Prev
</button>
<button onClick={() => fetchPage(page + 1)}>Next</button>
<h3>3️⃣ Infinite Scroll</h3>
<p>Scroll down to load more data automatically.</p>
<h3>4️⃣ Loading & Error Handling</h3>
     {loading && <p>Loading...</p>}
     {error && <p style={{ color: "red" }}>{error}</p>}
<ul>
       {posts.map((post) => (
<li key={post.id}>{post.title}</li>
       ))}
</ul>
</div>

 )
}
export default App54