 let h1=document.createElement("h1")
 h1.textContent="hello";
 document.body.append(h1)

 let rh1=React.createElement("h1", {}, React.createElement("span", null,"i am under h1"));

 let realDom=document.querySelector("#root");

 let rootOfReact=ReactDOM.createRoot(realDom);
 rootOfReact.render(rh1)

 


 //document.body.append(rh1), not samj pa raha hai 

 console.log("real dom->",h1)
 console.log("virtual dom->",rh1)