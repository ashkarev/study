import { useState } from 'react'
import './App.css'

function App() {
  const [add,setAdd]=useState(0)
  
  const addVal=()=>{
    setAdd(add+1)
  
  }

  return (
    <>
     <h1>{add}</h1>
     <button onClick={addVal}>click</button>
    </>
  )
}

export default App
