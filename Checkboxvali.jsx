import { useState } from "react"

function Checkboxvali(){

    const[skill,setSkill] = useState([])
    function change(event){
        if(event.target.checked){
            setSkill([...skill ,event.target.value])
        }else{
            setSkill([...skill.filter((item)=>item!=event.target.value)])
        }
    }
    return(

        <div>
            <h3>This is checkbox</h3>
            <input onChange={change} type="checkbox" value=" javascript " id="javascript" />
            <label htmlFor="javascript">javascrip</label>
            <br />
            <input onChange={change} type="checkbox" value=" css"  id="css"/>
            <label htmlFor="css">css</label>

            <h3>{skill }</h3>
        </div>

    )
}

export default Checkboxvali