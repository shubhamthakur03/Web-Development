import React, { useState } from 'react'

const App = () => {

  let [count , setCount]=useState(0);
// let count=10;
console.log(count);



  return (
    <div>
      <h1>count is -{count}</h1>

      <button onClick={()=>{
        // count++;
        // console.log(count);
        setCount(count+1);
        // both are same setCount(++count) but this is different setCount(count++)(post increment);;
      }}
      >
        increment
      </button>
    </div>
  )
}

export default App
