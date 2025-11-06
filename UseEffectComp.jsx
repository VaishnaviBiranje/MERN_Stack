import React, { useEffect, useState } from 'react'

const useEffectComp = () => {
    const [count, setCount] = useState(0);
    useEffect(() => { alert("welcome To UseEffect") }, []);
    //useEffect(()=>{alert("welcome To UseEffect")});


    useEffect(() => { setTimeout(() => { setCount(count + 1); }, 4000) }, [])

    const change = () => {
        useEffect(setCount(count + 1), [count])
    }

    return (
        <div>
            <h1 style={{ border: "2px solid black", width: "700px", height: "60px", boxShadow: "1px 3px 1px 2px" }}>Use Effect Component</h1>

            <h2 style={{ color: "red" }}>Example 1</h2>
            <p><b>UseEffect : </b>is basically use three way for different purpose
                <br />1. first one is when component is loded and after every changes
                <br />2. second way is when component loded only that that time
                <br />3 . third way is when paricular state change that time

            </p>

            <h3>count is {count}</h3>
            <button onClick={change}>increas</button>


        </div>
    )
}

export default useEffectComp
