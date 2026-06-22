import React, { useState } from "react";

function FrontforTable() {
  const [table, setTable] = useState("");
   const[number,setNumber]=useState("")
  function getTable() {
    fetch("http://localhost:8080/table/"+number)
      .then((response) => response.text())
      .then((data) => setTable(data));
  }
  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>Tables</h1>
      <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)}/>
      <button onClick={getTable}>Get Table from Backend</button>
      <pre>{table}</pre>
    </div>
  );
}

export default FrontforTable;