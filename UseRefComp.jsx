import React, { useRef } from 'react'

const UseRefComp = () => {
  const intera = useRef()
  const btnclick =()=>{
    intera.current.style.color = "red";
    intera.current.style.focus;
    intera.current.style.backgroundColor = "yellow"
    
  }
  return (
    <div>
         <h1 style={{border:"2px solid black" ,width:"600px", height:"60px" , boxShadow:"1px 3px 1px 2px"}}>UseRef Component</h1>
         <h2 style={{ color: "red" }}>Example 1</h2>
         <input ref={intera}  type="text" placeholder='enter Your name' />
          <br></br>
         <input ref={intera} type="text" placeholder='password'/> 
          <br></br> <br></br>  
         <button onClick={btnclick}>Click me</button>         
      
    </div>
  )
}

export default UseRefComp
