import React from 'react'
import Parent from './Parenttochild/Parent'

function Child() {
    let a=10
  return (
    <div>
        <Parent value={a}/>
    </div>
  )
}

export default Child