import React, { useState } from 'react'
import { useEffect } from 'react'

const App = () => {
    const [num, setNum] = useState(10)
     const btnClicked = () =>{
      setNum(num+1)
      console.log(num+1);
      
     }
     
    // const [user, setUser] = useState("shoaib")
    
    // function changeUser(){
    //   setUser("shoaib khan")
    // }
    // function increase(){
    //    setNum(num+1)
    // }
    // function decrease(){
    //   setNum(num-1)
    // }
    // function addFive(){
    //   setNum(num+5)
    // }
  return (
    <div>
       {/* <h1>{user}</h1> */}
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
       {/* <button onClick={increase}>increase</button>
       <button onClick={decrease}>decrease</button>
       <button onClick={addFive}>add five</button> */}
    </div>
  )
}

export default App
