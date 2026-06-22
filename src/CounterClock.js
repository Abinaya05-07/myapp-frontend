import React,{useState} from "react";
export const CounterClock = () => {
    const[count,setCount]=useState(10);
    function handleDecrease(){
        setCount(count-1);
    }
    function handleIncrease(){
        setCount(count+1);
    }
    function handleReset(){
        setCount(0);
    }
return(
    <div style={{textAlign:"center",marginTop:"100px"}}>
        
        <h1>Counter Clock</h1>
        <h1>{count}</h1>
    <button onClick={handleDecrease}>Decrease</button>
    <button onClick={handleIncrease}>Increase</button>
    <button onClick={handleReset}>Reset</button>
    </div>
)
}
