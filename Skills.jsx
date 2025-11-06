import { useState } from "react"

function  Skills(){
     const [skills,setSkills] = useState([]);
     
     const handlChange = (event) =>{
        console.log(event.target.value, event.target.checked);
        if(event.target.checked){
            setSkills([...skills,event.target.value])
        }else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }

    }

    return(
           
        <div>
                <input onChange={handlChange} type="checkbox"  id="HTML" value="HTML"/>
                <label htmlFor="HTML">HTML</label>
                <br></br>
                <input onChange={handlChange}  type="checkbox" id="CSS" value="CSS"  />
                <label htmlFor="CSS">CSS</label>
                <br></br>
                <input onChange={handlChange}  type="checkbox" id="JavaScript" value="JavaScript"/>
                <label htmlFor="JavaScript">JavaScript</label>
                <br></br>
                <input onChange={handlChange}  type="checkbox" id="ReactJs" value="ReactJs"/>
                <label htmlFor="ReactJs" >React Js</label>
                
                <h1>{skills.toString()}</h1>



        </div>
    )
}

export default Skills