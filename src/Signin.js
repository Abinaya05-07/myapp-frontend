import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signin() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");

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
      alert(
        "Password must be 8-15 characters and contain at least one number and one special character"
      );
      return;
    }

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }

    alert("Signin Successfully");
  };

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>Signin Page</h1>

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

      <p>
        Already have an account?{" "}
        <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Signin;