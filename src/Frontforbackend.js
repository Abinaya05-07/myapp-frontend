import React,{useState}from 'react';

function Frontforbackend() {
    const[msg,setMsg] = useState('');
    function getMessage(){
        fetch("http://localhost:8080/hello")
        .then(res => res.text())
        .then(data => setMsg(data));
    }
  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>This is "REACT FRONT END</h1>
        <button onClick={getMessage}>Get Message from Backend</button>
        <p>Message from backend:{msg}</p>
      
    </div>
  )
}
export default Frontforbackend
