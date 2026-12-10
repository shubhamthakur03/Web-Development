// document.querySelector

// let abcd= document.getElementById("abcd");

//  let abcd=document.getElementsByClassName("abcd") 
// // array jaise structure ho skata hai
// console.log(abcd);

//  let abcd=document.querySelectorAll("h1")//gives node list
//  console.dir(abcd)

// let h1=document.querySelector("h1")
// h1.innerHTML="shubham kaise ho", html bhi likh sakta hu , or html bhi daal sakt ahu
// h1.textContent="text badal gaya"
// h1.innerText="shubham ne text badal diya"


//attribute manipulation
//   let a=document.querySelector("a")
// //  a.href="https://www.google.com"
//  a.setAttribute("href","https://www.google.com");

//DYNAMIC DOM MANIPULATION

//phele create karo
// element append/prepand karo jaha bhi chaiye vaha
//  let h1=document.createElement("h1")
// h1.textContent="hello ji";
// document.body.append(h1)
//document.queryselector("body").prepand(h1)
//append m script k baad aata hai,aakhiri element ye hoga 
//prepand m script k phele aata hai, phela element ye hoga

//style update, js se css badalna

let h1=document.querySelector("h1")
h1.style.color="red"
h1.style.font="gilroy"

//h1.classList.remove("")
//h1.classList.add()
// h1.classList.toggle("")
