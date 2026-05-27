import React from 'react'
import Child1 from './Child1'
import Child2 from './Child2'

  let m = 10

function Parent() {
  let[data,setdata]=userstate(10)

  function hai(k) {
    setdata(k)
  }
    console.log(m)

  return (
    <div>
      <Child2  n={hai} />
      <Child1 j={data} />
    </div>
  )
}

export default Parent
