import React, { useEffect, useState } from 'react'

function Login({value}) {
  let[a,seta]=useState("")
  useEffect(()=>{
    console.log("Login")

  },[])

  useEffect(()=>{
    console.log(a)
  },[a])
  
  let handlesubmit =(e)=>{
       e.preventDefault()
       seta("")
       value()
       console.log("Login button clicked")
       console.log(e)
  }
  let handlechange=(e)=>{
    console.log("handle change called")
    // console.log(j.target.value)
    seta(e.target.value)

  }
  return (
    <div>
        <h1>Login </h1>
        {a}
        <input type='text' value={a} onChange={handlechange}/>
        <form onSubmit={handlesubmit} > 
          <button type='submit'>Login</button>
        </form>

      <button onClick={handlesubmit}>Click</button> 
    </div>
  )
}

export default Login













