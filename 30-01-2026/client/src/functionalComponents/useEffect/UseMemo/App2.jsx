import React, { useState, useMemo } from "react"

 function App2() {
 
 const [count, setCount] = useState(0)
 const [number, setNumber] = useState(1)
 function slowFunction(num) {
 
    console.log("Calculating...")
   for (let i = 0; i < 1000000000; i++) {} // slow loop
   return num * 2
 }
 const result = useMemo(() => {
   return slowFunction(number)
 }, [number])
 return (

<div>
<h2>Count: {count}</h2>
<button onClick={() => setCount(count + 1)}>Increase Count</button>
<h2>Result: {result}</h2>
<button onClick={() => setNumber(number + 1)}>Increase Number</button>
</div>

 )
}
export default App2