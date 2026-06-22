import React from 'react'

export const LoginValidation = () => {
    let validUsername = "admin";
    let validPassword = "password123";
    const handleClick = () => {
        const username = document.getElementById("userid").value;
        const password = document.getElementById("passid").value;
        if (username === validUsername && password === validPassword) {
            // alert("Login successful!");
            document.getElementById("res").textContent = "Login successful!";
        } else {
            if(username !== validUsername) {
                // alert("Invalid username.");
                document.getElementById("res").textContent = "Invalid username.";
            }
            else{
                // alert("Invalid password.");
                document.getElementById("res").textContent = "Invalid password.";
            }
        }
    }
  return (
    <div>
        <h1>Login here</h1>
        <label>Username:</label>
        <input type="text" id="userid" placeholder="Enter username"></input>
        <br/>
        <label>Password:</label>
        <input type="password" id="passid" placeholder="Enter password"></input>
        <br/>
        <button onClick={handleClick}>Login</button>
          <h1 id="res"></h1>
    </div>
  )
}

