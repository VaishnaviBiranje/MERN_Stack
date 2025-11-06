import React, { useState } from 'react'


const UseStateComp = () => {
    const [counter, setCounter] = useState(0);
    const [col, setCol] = useState("black");
    const [stu, setStu] = useState({
        name:"vaishnavi",
        age: 21,
        rollno:21,
        cgpa:7.7
    })

    const changeage=()=>{
        setStu((stu)=>{
            return {...stu,age:20}
        })
    }

    return (
        <div>

            <h1 style={{border:"2px solid black" ,width:"700px", height:"60px" , boxShadow:"1px 3px 1px 2px"}}>Use State Component</h1>
            <h2 style={{ color: "red" }}>Example 1</h2>
            <h2>Count is {counter}</h2>
            <button onClick={() => setCounter(counter + 1)}>Increment</button>
            <button onClick={() => setCounter(counter - 1)}>Decrement</button>
            <br></br>
            <hr />


            <h2 style={{ color: "red" }}>Example 2</h2>
            <h2>My Favourite Color </h2>
            <h1 style={{color:col}}>Shree Gneshay Namah </h1>
            <select onChange={(event) => setCol(event.target.value)}>
                <option value="red">Red</option>
                <option value="pink">Pink</option>
                <option value="yellow">Yellow</option>
                <option value="blue">Blue</option>
                <option value="green">Green</option>
            </select>
            <br></br>
            <hr />


            <h2 style={{ color: "red" }}>Example 3</h2>
            <button onClick={changeage}>Update Information</button>
            <h3>student name: {stu.name}</h3>
            <h3>student age: {stu.age}</h3>
            <h3>student rollno: {stu.rollno}</h3>
            <h3>student cgpa: {stu.cgpa}</h3>


        </div>
    )
}

export default UseStateComp
