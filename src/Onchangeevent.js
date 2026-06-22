import React from 'react'

export const Onchangeevent = () => {
    const handlechange=(e)=>{
        console.log(e.target.value);
    }
  return (
    <div>
        <input type="text" placeholder="Enter text" onChange={handlechange}></input>
    </div>
  )
}

