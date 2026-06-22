
import React, { useState } from 'react';
export const Loginhook = () => {
    const[user,setUser]=useState("");
    const[password,setPassword]=useState("");
    const[resultUser,setResultUser]=useState("");
    const[resultPassword,setResultPassword]=useState("");
    const myuser="Abi";
    const mypassword="Abinaya";
    const handleclick=()=>{
        setResultUser(user);
        setResultPassword(password);
        if(user === myuser && password === mypassword){
            alert("Login successful");
        }
        else{
            alert("Login failed");
        }

    }
  return (
    <div style={{ backgroundColor: "lightblue", height: "100vh" }}>
        <center><h1>Login here</h1></center>
         <input type="text" placeholder="Enter username" value={user} onChange={(e)=>setUser(e.target.value)} /> 
        <br/><br/>
         <input type="text" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)} /> 
        <br/><br/>
        <button onClick={handleclick}>Login</button>
        <h1>{resultUser}</h1>
        <h1>{resultPassword}</h1>
    </div>
  )
}

