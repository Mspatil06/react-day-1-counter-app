import React, { useState } from 'react'
import One from './functionalComponents/One'


import Parent from './functionalComponents/props/childtochild/Parent'
// import Child from './functionalComponents/props/parentToChild/Child'

import { store } from './functionalComponents/globalState/Toolkit/app'
import { Provider } from 'react-redux'

import Profile from './functionalComponents/condentionalRendering/Profile'
import Login from './functionalComponents/condentionalRendering/Login'
import Signup from './functionalComponents/condentionalRendering/Signup'
import Task from './functionalComponents/condentionalRendering/Task'
import A from './functionalComponents/Layout/HigherOrderComponents/A'
import B from './functionalComponents/Layout/HigherOrderComponents/B'
import Header from './functionalComponents/Layout/HigherOrderComponents/Header'
import Footer from './functionalComponents/Layout/HigherOrderComponents/Footer'
import Layout from './functionalComponents/Layout/HigherOrderComponents/Layout'
import Child from './functionalComponents/useCallback/App3'
import App1 from './functionalComponents/ReactMemo/App1'
import App2 from './functionalComponents/useEffect/UseMemo/App2'
import App3 from './functionalComponents/useCallback/App3'
import TodoApp from './functionalComponents/useCallback/TodoApp'
import App14 from './functionalComponents/ApiCall/App14'
import App24 from './functionalComponents/ApiCall/App24'
import App34 from './functionalComponents/ApiCall/App34'
import App44 from './functionalComponents/ApiCall/App44'
import App54 from './functionalComponents/ApiCall/App54'
import App64 from './functionalComponents/ApiCall/App64'


function App() {
  //  let [state,setState]=useState(true)
  return (
    

   
    <Provider store={store}>

      <>
    {/* <button onClick={()=>setState(!state)}>Click</button>
     <Header/>
     <Layout value={A}/>
    {state?<A/>:<B/>} */}
  
   {/* <Footer/> */}
 
    {/* <Task/> */}
    {/* <Profile/> */}
    {/* <Login/>
    <Signup/> */}
    {/* <A/> */}
 {/* <Child/> */}

{/* <App1/> */}

{/* <App2/> */}

{/* <App3/> */}

{/* <TodoApp/> */}

{/* <App14/> */}

{/* <App24/> */}

{/* <App34/>/ */}

{/* <App44/> */}

{/* <App54/> */}

<App64/>

  </>=
    </Provider>

  )
}

export default App