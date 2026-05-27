import React from 'react'

function Child2({ n }) {
  return (
    <div>
      <button onClick={() => n(20)}>
        Send data to parent
      </button>
    </div>
  )
}

export default Child2
