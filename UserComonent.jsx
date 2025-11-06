import { useState } from "react"

function Uesr(){
    return(
        <h1>This User Component! from export default !</h1>
    )
}
 
export function Likes(){
    const [like,setLike] = useState(0);
    return(
        <>
        <button onClick={()=> setLike(like + 1)}>Clicke Here to Like </button>
        <p>Likes: {like}</p>
        </>
    )
}

export default Uesr;