import React, { useState } from 'react'
import Child1 from './Child1'
import Child2 from './Child2'

function parent() {
    let [data,setdata]=useState(10)
    let m=10
    function hai(k){
      setdata(k)
    }
    console.log(m)
  return (
    <div>
          <Child2 n={hai}/>
          <Child1 j={data}/>
       
    </div>
  )
}

export default parent