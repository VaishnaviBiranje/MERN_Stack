import React, { useMemo, useState } from 'react'
import Header from './Header';


const UseMemoComp = () => {
    const [count,setCount] = useState(0);
    const [number,setNumber] = useState(0);
    const cubehandle =(number)=>{return Math.pow(number,3)}
    const result = useMemo(()=>cubehandle(number),[number])
  return (
    <div>
        <h1 style={{border:"2px solid black",marginLeft:"70px" ,width:"600px", height:"60px" , boxShadow:"1px 3px 1px 2px"}}>UseMemo Component</h1>
        <h2 style={{ color: "red" }}>Example 1</h2>
        <h3>count is: {count}</h3>
        <button onClick={()=>setCount(count+1)}>Increas Count</button>
        <button onClick={()=>setCount(count-1)}>Decrease Count</button>
        <br></br> <br></br><br></br>

        <input type="text" placeholder='enter number' onChange={(event)=>setNumber(event.target.value) }/>
        <br></br>
        <button onClick={cubehandle}>Click me</button>
        <h1>Cube is {result}</h1>
        <br></br>
        <br></br>

        <h2 style={{ color: "red" }}>Example 2</h2>
        <Header/>


        
      
    </div>
  )
}

export default UseMemoComp
