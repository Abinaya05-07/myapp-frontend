import React, { useState } from "react";
export const Login=()=>{
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const[task,setTask]= useState("");
  const handleLogin = () => {
     fetch("http://localhost:8080/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    username,
    password,
  }),
})
.then((res) => res.text())
.then((data) => setMessage(data));
  }
    // if (username === "" || password === "") {
      // alert("Please enter username and password");
      // return;
    // }

    // alert("Login Successfully");
  // };

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>


    </div>
  );
}

