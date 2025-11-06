function ClickEventFuncall(){
    function callFun(){
        alert("Function is called...")
    }
    const fruit = (name)=>{
        alert(name)
    }
    return(
        <div>
            <h1>Event and Function call</h1>
            <button onClick={callFun}>Click Me</button>
            <button onClick={()=>fruit("apple")}>Apple</button>
            <button onClick={()=>fruit("banana")}>banana</button>
        </div>
    )
}
export default ClickEventFuncall