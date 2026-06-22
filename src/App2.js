import React from 'react'

const Greeting = (props) => {
  return (
    <div>
      <h1>Hello,{props.name}!</h1>
      <p>You are{props.age} years old.</p>
    </div>
  );
};
export const App2=()=>{
    return(
        <div>
            <Greeting name="Abi" age={19} />
            <Greeting name="Suguna" age={21} />
            </div>
    );
};


