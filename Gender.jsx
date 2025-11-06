import { useState } from "react"


function Gender(){
    const[gender,setGender] = useState("female");
    const[city,setCity] = useState()
    return(

     <>
     <h2>Select gender:</h2>
     <input type="radio" id="male" name="gender" value="male"
      onChange={(event)=>setGender(event.target.value)} />
     <label htmlFor="male">Male</label>
     <br></br>
     <input type="radio" id="female" value="female" name="gender"
     onChange={(event)=>setGender(event.target.value)}/>
     <label htmlFor="female" >Female</label>
     
     <h2>Selected gender is {gender}</h2>

     <h3>Select City :</h3>
     <select defaultValue={"Mumbai"} onChange={(event)=>{setCity(event.target.value)}}>
        <option value="Pune">Pune</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Kolhapur">Kolhapur</option>
        <option value="Satara">Satara</option>

     </select>
        <h3>Slected city is {city}</h3>
     </>   


    )
}

export default  Gender;