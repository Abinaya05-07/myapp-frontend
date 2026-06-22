import React,{useState,useEffect} from "react";

export const Dependancyarray = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed to:", count);
    alert("Count changed to: " + count);
  }, [count]);

  return (
    <div>
        <h1>Count:{count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase</button>
      
    </div>
  )
}


