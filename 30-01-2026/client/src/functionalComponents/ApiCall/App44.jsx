import React, { useState } from "react"

function App44() {

  const [output, setOutput] = useState(null)

  // 1 Query Parameter Example

  const queryExample = async () => {

    const response = await fetch(

      "https://jsonplaceholder.typicode.com/posts?userId=1"

    )

    const data = await response.json()

    console.log("Query Data:", data)

    setOutput(data)

  }

  // 2 Dynamic URL Example

  const dynamicUrlExample = async () => {

    const id = 3

    const response = await fetch(

      `https://jsonplaceholder.typicode.com/posts/${id}`

    )

    const data = await response.json()

    console.log("Dynamic URL Data:", data)

    setOutput(data)

  }

  // 3 Parallel API Calls (Promise.all)

  const parallelExample = async () => {

    const [posts, users] = await Promise.all([

      fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json()),

      fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json())

    ])

    console.log("Posts:", posts)

    console.log("Users:", users)

    setOutput({ postsCount: posts.length, usersCount: users.length })

  }

  // 4 Sequential API Calls

  const sequentialExample = async () => {

    const postResponse = await fetch(

      "https://jsonplaceholder.typicode.com/posts/1"

    )

    const post = await postResponse.json()

    const userResponse = await fetch(

      `https://jsonplaceholder.typicode.com/users/${post.userId}`

    )

    const user = await userResponse.json()

    console.log("Post:", post)

    console.log("User:", user)

    setOutput({ post, user })

  }

  return (
    
<div style={{ padding: "20px" }}>
<h2>Four API Call Examples</h2>
<button onClick={queryExample}>Query Parameter</button>
<br /><br />
<button onClick={dynamicUrlExample}>Dynamic URL</button>
<br /><br />
<button onClick={parallelExample}>Parallel Calls</button>
<br /><br />
<button onClick={sequentialExample}>Sequential Calls</button>
<br /><br />

      {output && (
<pre>{JSON.stringify(output, null, 2)}</pre>

      )}
</div>

  )

}

export default App44
 



