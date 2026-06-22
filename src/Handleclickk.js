import React from 'react';

export const Handleclickk = () => {
  const n = 30;

  const handleClick = () => {
    document.getElementById("res").textContent = "button clicked";
  };

  const handleClick2 = () => {
    document.getElementById("res").textContent = "button double clicked";
  };

  const handleclick3 = () => {
    document.getElementById("res").textContent = "good cat";
  };

  return (
    <div>
      <h1>EVENT HANDLING: {n}</h1>

      <button onClick={handleClick}>Click me</button>

      <button onDoubleClick={handleClick2}>Double Click me</button>

      <h1 id="res">good cat</h1>

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd-HO_S9iyH5dvmu2Znr0scVTDUtpghDJ8sw&s"
        alt="dog"
        width="300"
        onClick={handleclick3}
      />
    </div>
  );
};