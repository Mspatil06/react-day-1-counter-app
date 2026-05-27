import React, { useState } from 'react'
import G from './G'
import H from './H'

function D({value}) {
  let[a,seta]=useState(10)
  return (
    <div>
      D
      <h1>Value in D {value}</h1>
        <G value={value}/>
        <H value={value}/>
    </div>
  )
}

export default D