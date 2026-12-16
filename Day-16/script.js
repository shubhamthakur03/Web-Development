// import React from "react"
// import {a,sum} from "./main.js"


// console.log(a)
//  let value= sum(20,30)
//  console.log(value)

let vall=document.querySelector("#root")
let div=React.createElement("h1",{},React.createElement("span",null," i am span "))
let rootOfReact=ReactDOM.createRoot(vall).render(div)

