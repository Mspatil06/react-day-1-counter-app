import React, { useEffect, useState } from 'react'
function A() {
 let [a, seta] = useState([])
 useEffect(() => {
   console.log("Hello")
   fetch("https://jsonplaceholder.typicode.com/posts")
     .then((d) => d.json())
     .then((d) => seta(d))
 }, [])
 return (
<div>
     {a.map((b) => (
<div key={b.id}>
<h1>{b.title}</h1>
<h3>{b.id}</h3>
</div>
     ))}
<button onClick={() => console.log("Clicked")}>
       change
</button>
</div>
 )
}
export default A






