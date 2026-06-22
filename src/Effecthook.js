import React,{useState,useEffect} from "react";
export const Effecthook = () => {
    const [message, setMessage] = useState("Loading...");
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setMessage("Hello,this in useEffect in action!");

        },2000);
        // return()=>clearTimeout(timer);
    },[])
    return(
        <div style={{textAlign:"center",marginTop:"100px"}}>
            <h1>{message}</h1>
        </div>
    );
}
    