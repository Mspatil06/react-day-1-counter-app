import React, { StrictMode } from 'react'
import B from './B'

function A() {
    let A=10
    let a={age:10}
    console.log(a)

    //own data state
    //api call
    //parent component props

  return (
    <StrictMode>
        <h1>This is A Component 10</h1>
        <h1>{a.age}</h1>
        <B Hello="hii"/>
  </StrictMode>
  )
}

export default A


 







