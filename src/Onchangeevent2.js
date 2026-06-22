import React, { useState } from 'react';
export const Onchangeevent2 = () => {
    const [text, setText] = useState("");
    const handlechange = (e) => {
        setText(e.target.value);
    }
    return (
        <div>
            <input
                type="text"
                placeholder="Enter text"
                onChange={handlechange}
            />
            <h2>You typed: {text}</h2>
        </div>
    );
}