import React, { useState } from 'react';
export const Loginhook2 = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignin, setShowSignin] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");
  let loginForm = null;
  let signinForm = null;
  const passwordPattern =
    /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,15}$/;
  const handleSignin = () => {
    if (
      name === "" ||
      email === "" ||
      username === "" ||
      password === "" ||
      confirmPassword === "" ||
      dob === ""
    ) {
      alert("All fields are mandatory except phone number");
      return;
    }
    if (!passwordPattern.test(password)) {
      alert("Password must be 8-15 characters and contain at least one number and one special character" );
      return;
    }
    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }
    alert("Signin Successfully");
  };
  const handleLogin = () => {
    alert("Login Successfully");
  };
  if (showLogin) {
    loginForm = (
      <div>
        <input
          type="text"
          placeholder="Enter username"
        />
        <br /><br />
        <input
          type="password"
          placeholder="Enter password"
        />
        <br /><br />
        <button onClick={handleLogin}>
          Login
        </button>
      </div>
    );
  }
  if (showSignin) {
    signinForm = (
      <div>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input
          type="tel"
          placeholder="Enter phone number (optional)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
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
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <br /><br />
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <br /><br />
        <button onClick={handleSignin}>
          Signin
        </button>
      </div>
    );
  }
  return (
    <div
      style={{
        backgroundColor: "lightblue",
        minHeight: "100px",
        padding: "20px"
      }}
    >
      <h1>Login & Signin Form</h1>
      <button
        onClick={() => {
          setShowLogin(true);
          setShowSignin(false);
        }}
      >
        Login
      </button>
      <button
        onClick={() => {
          setShowSignin(true);
          setShowLogin(false);
        }}
        style={{ marginLeft: "10px" }}
      >
        Signin
      </button>
      <br /><br />
      {loginForm}
      {signinForm}
    </div>
  );
};
