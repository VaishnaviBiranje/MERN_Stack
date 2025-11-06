import { useState } from "react"

 function ControlleComp(){
    const [name,setName] = useState("")
    const [password,setPassword] =useState("")
    const [email,setEmail] = useState("")
    
  
    
    return(
        <div>
            <h1>controll component</h1>
            <form action="">
                <input type="text" value={name} placeholder="Enter Your Name" onChange={(event)=>{setName(event.target.value)}} />
                <br />
                <input type="password" value={password} placeholder="Enter password" onChange={(event)=>{setPassword(event.target.value)}}/>
                <br />
                <input type="email" value={email} placeholder="Enter Your Email"onChange={(event)=>{setEmail(event.target.value)}}/>
                <h4>{name}</h4>
                <h4>{password}</h4>
                <h4>{email}</h4>
                <button>Submit</button>
                <button onClick={(event)=>{setName(""), setEmail(""), setPassword("")}}>clear</button>
            </form>
        </div>
    )
 }

 export default ControlleComp