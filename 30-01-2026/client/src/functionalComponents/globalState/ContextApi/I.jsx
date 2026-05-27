import React, { useContext, useState } from 'react'
import { context } from './A'


function I() {
// console.log(context)
let {a,seta}=useContext(context)

  return (
    <div>
        {/* <h3>This is value in I {value}</h3> */}
        <h3>This is value in A {a}</h3>
        <button onClick={()=>{seta(a+1)}}>click</button>
    </div>
  )
}

export default I