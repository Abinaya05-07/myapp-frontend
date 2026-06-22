import React from 'react'

export const Clock = () => {
    let n=0;
function plus(){
    n++;
    // console.log(n);
     document.getElementById("res").textContent = n;
}
function minus(){
    n--;
    // console.log(n);
     document.getElementById("res").textContent = n;
}

return(
<div>
     <h1 id="res">0</h1>
<button onClick={plus}>+</button>
<button onClick={minus}>-</button>
</div>
);
};
