import React, { useState } from 'react'

function C({value}) {

    console.log(value)
   let[A,setA]= useState(88)
  return (
    <div>
           <h3>Thid is C Component {A}</h3>
          
    </div>
  )
}

export default C