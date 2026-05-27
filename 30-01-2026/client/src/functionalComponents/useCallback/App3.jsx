import React, { useState, useCallback } from "react"

const Child = React.memo(({ handleClick }) => {

  console.log("Child Rendered")

  return <button onClick={handleClick}>Click Me</button>

})

function App3() {

  const [count, setCount] = useState(0)

  const handleClick = useCallback(() => {

    console.log("Button clicked")

  }, [])

  return (
<div>
<h2>Count: {count}</h2>
<button onClick={() => setCount(count + 1)}>Increase</button>
<Child handleClick={handleClick} />
</div>

  )

}

export default App3
 





 

