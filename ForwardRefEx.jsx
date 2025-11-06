import { useRef } from "react"
import UserInput from "./UserInput"

function ForwardRefEx(){
    const inputRef = useRef(null)
    const updateuserinput =()=>{
        inputRef.current.focus();
        inputRef.current.value=1000;
        inputRef.current.style.color='pink'
    }

    return(
        <>
        <h1>Forward Ref</h1>
        <UserInput ref={inputRef}/>
        <button onClick={updateuserinput}>Update User Filed</button>
        </>
    )
}
export default ForwardRefEx