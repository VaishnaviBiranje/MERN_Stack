import { useState } from "react"

function DerivedState(){
    const [users,setUsers] = useState([])
    const [user,setUser] = useState()

    function onchHandler(){
        setUsers([...users,user])
    }

    const total  = users.length;
    const last   = users[users.length-1]
    const unique = [...new Set(users)].length
    return(
        <>
        <h2>Total Users: {total}</h2>
        <h2>Last User: {last}</h2>
        <h2>Unique User: {unique}</h2>
        <input onChange={(event)=>{setUser(event.target.value)}} type=" text" placeholder="name" /> 
        <button onClick={onchHandler}>add user</button>
        </>
    )
}
export default DerivedState