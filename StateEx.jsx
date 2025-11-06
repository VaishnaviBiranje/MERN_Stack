import { useState } from "react";

function StateEx(){
    const [fruits,setFruits] = useState("Apple")
    const onChange = ()=>{setFruits("mango")}

    const [count, setCount] = useState(0);
    const updateI = ()=>{setCount(count+1)}
    const updateD = ()=>{setCount(count-1)}

    const [display,setDisplay] = useState(true)

    return(
        <div>
         <h1>State Example:</h1>   
        <h4>Fruit : {fruits}</h4>
        <button onClick={onChange}>Cheange Fruit</button>

        <h4>Count:{count}</h4>
        <button onClick={updateI}>Increment</button>
        <button onClick={updateD}>Decrement</button>

        <h4>Hide Toggle</h4>
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
        {
            display ? <h3>Hello Vaishnavi </h3> :null
        }

        </div>

    )

}

export default StateEx;