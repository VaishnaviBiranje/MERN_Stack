import { useState } from "react"

function GetInput(){
     const [val,setVal] = useState("")
    return(
       
        <div>
            <h1>Get Input Field </h1>
            <input type="text" value={val} onChange={(event)=>{setVal(event.target.value)}}/>
            <h3>{val}</h3>
            <button onClick={()=>setVal("")}>clear value</button>
        </div>
    )
}
export default GetInput