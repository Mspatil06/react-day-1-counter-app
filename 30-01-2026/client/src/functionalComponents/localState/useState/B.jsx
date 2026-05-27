import React, { useState } from 'react'

function B() {
  let[A,hello]=useState(
      {
        name:"Mallikarjun", city:"Bangalore"
      }
    )
      console.log(A)
  let set=()=>{
    hello({
      ...A,city:"Hyderbad"
    })
 
  }

  return (
    <div>
       <h3>{A.name}</h3>
       <h3>{A.city}</h3>
    
      <button onClick={set}>click</button>
    </div>
  )
}

export default B