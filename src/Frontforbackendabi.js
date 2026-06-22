import React, { useState } from "react";

function Frontforbackendabi() {
  const [msg, setMsg] = useState("");
  const [newMsg, setNewMsg] = useState("");
  const [messages, setMessages] = useState([]);

  function getMessage() {
    fetch("http://localhost:8080/hello")
      .then((res) => res.text())
      .then((data) => setMsg(data));
  }

  function saveMessage() {
    fetch("http://localhost:8080/hello", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newMsg }),
    })
      .then((res) => res.text())
      .then((data) => alert(data));
  }
  function getAllMessages() {
    fetch("http://localhost:8080/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>This is "REACT FRONT END"</h1>
      <button onClick={getMessage}>Get Backend Message</button>
      <p>Message from backend: {msg}</p>
      <input
        type="text"
        placeholder="New message"
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
      />
      <button onClick={saveMessage}>Save to DB</button>

        <br /><br />
        <button onClick={getAllMessages}>Messages</button>

      <h3>All Saved Messages</h3>

      <ul style={{ listStyle: "none" }}>
        {messages.map((message) => (
          <li key={message.id}>{message.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default Frontforbackendabi;
