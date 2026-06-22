import React,{useState} from "react";
export const CounterClock2 = () => {
    const[count,setCount]=useState(10);
    
return(
    <div style={{textAlign:"center",marginTop:"100px"}}>
        
        <h1>Counter Clock2</h1>
        <h1>{count}</h1>
    <button onClick={()=>setCount(count-1)}>Decrease</button>
    <button onClick={()=>setCount(count+1)}>Increase</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </div>
)
}
