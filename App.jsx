import { useState } from "react"
import Header from "./Header"
import Skills from "./Skills";
import Gender from "./gender";
import Table from "./Table";
import Clock from "./Clock";
import PrintData from "./PrintData";
import College from "./College";
import Uesr,{Likes} from "./UserComonent";
import CurlyBraces from "./CurlyBraces";
import ClickEventFuncall from "./ClickEventFuncall";
import StateEx from "./StateEx";
import PropsComp from "./PropsComp";
import Wrapper from "./Wrapper";
import GetInput from "./GetInput";
import ControlleComp from "./ControlleComp";
import Checkboxvali from "./Checkboxvali";
import UserProfile from "./UserProfile";
import RefExample from "./RefExample";
import ForwardRefEx from "./ForwardRefEx";
import FormStatus from "./FormStatus";
import DerivedState from "./DerivedState";

function Apple(){
  const [color,setColor] = useState("red");
  const [val,setVal] = useState("");
  const [name,setName] = useState("");
  const [password,setPassword] = useState("");
  const [email,setEmail] = useState("");
  return(
    <div>
      <h1>Shree Swami Smarth</h1>
      <Header/>
      <input value={val} type="text" onChange={(event)=> setVal(event.target.value)}/>
      <h1>{val}</h1>
    
      <button onClick={()=>setVal("")}>Clear Value</button>
       
       
    <form action="">
        <input placeholder={"enter yor name"} type="text" value={name} onChange={(event)=>setName(event.target.value)}/>
        <br></br>
        <input placeholder={"enter your password" } type="password" value={password} onChange={(event)=>setPassword(event.target.value)} />
        <br></br>
        <input placeholder={"Enter Email"} type="email" value={email} onChange={(event)=>setEmail(event.target.value)}/>
        <br></br>
        <button>Submit</button>
        <button onChange={()=>{setName(""); setPassword(""); setEmail("")}}>Clear</button>
    </form>
    <h4>{name}</h4>
    <h4>{password}</h4>
    <h4>{email}</h4>
    <button onChange={()=>{setName(""); setPassword(""); setEmail("")}}>Clear</button>

    <Skills />
    <Gender />
    <Fruit/>
    <Table  />
    <Uesr/>
    <Likes/>

    <select onChange={(event)=>setColor(event.target.value)}>
      
      <option value={"red"}>Red</option>
      <option value={"blue"}>Blue</option>
      <option value={"green"}>Green</option>
      <option value={"orange"}>Orange</option>
      <option value={"pink"}>Pink</option>
    </select>
    <Clock color={color} />
    <College/>
    <br/>
    <hr></hr>
    <h1>Practice</h1>
    <CurlyBraces/>
    <br/>
    <hr></hr>
    <ClickEventFuncall/>
    <br/>
    <hr></hr>
    <StateEx/>
    <br/>
    <hr></hr>
    <PropsComp name="vaishnavi" />
    <br/>
    <hr></hr>
    <h1>Wrapper Example (Advance props)</h1>
    <Wrapper>
      <h3>This is wrapper component</h3>
    </Wrapper>
    <br/>
    <hr></hr>
    <GetInput/>
    <br/> 
    <ControlleComp/>
    <br/>
    <hr></hr>  
    <Checkboxvali/>
    <br/>
    <hr></hr> 
    <UserProfile/>
    <br/>
    <hr></hr> 
    <RefExample/>
    <br/>
    <hr></hr>  
    <ForwardRefEx/>
    <br/>
    <hr></hr>
    <DerivedState/>
    <br/>
    <hr></hr>  

  

    </div>
    
  )

}

function Fruit(){
  return(
    <h1>This is Fruit Section...</h1>
  )
}

export default Apple
