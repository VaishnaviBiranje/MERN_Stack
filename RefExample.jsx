import { useRef } from "react";
function RefExample(){
    const inutRef = useRef(null)
    const h1Ref = useRef(null)

    const inputHandeller =()=>{
        inutRef.current.focus();
        inutRef.current.style.color='red'

    }
    const toggleHandler =()=>{
        if(inutRef.current.style.display !='none'){
            inutRef.current.style.display='none'
        }
        else{
            inutRef.current.style.display='inline'
        }
    }

    const h1Handler =()=>{
        h1Ref.current.style.color='red'

    }

    const h1Toggle =() =>{
        if(h1Ref.current.style.display !='none'){
            h1Ref.current.style.display ='none'
           
        }
        else{
             h1Ref.current.style.display ='inline'
        }
    }
    

    return(
        
        <div>
            <h1>useRef</h1>
            <button onClick={toggleHandler}>Toggle</button>
            <input ref={inutRef} type="text" placeholder="Enter Your Name"/>
            <button onClick={inputHandeller}>Focuse on Input field</button>
            <h1 ref={h1Ref} >Vaishnavi You Are Great</h1><br />
            <button onClick={h1Handler}>Handler</button>
            <button onClick={h1Toggle}>Toggle</button>
            
             
        </div>
    )
}

export default RefExample