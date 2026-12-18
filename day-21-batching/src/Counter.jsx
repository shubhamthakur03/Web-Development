import React, { useState } from 'react'

const counter = () => {
    console.log("counter is rerendering...")
    let[count,setCount]=useState(0);
    
  return (
    <div>
      <h1>Count is {count}</h1>
      <button
      onClick={() => {
        setCount((prev) => {
            //setcount((prev)=>prev+1), implicit return 
           return prev+1;

        });
      }}> 
      increment
      </button>
    </div>
  )
}

export default counter

