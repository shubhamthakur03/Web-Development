//browser m page par  kio bhi harkat karo evevt rage ho jaieya
//event mtlb kuch action hua, event listner ka mtlb kuch action ka rxn diya

//  let p=document.querySelector("p");
// p.addEventListener("dblclick",()=>{
//     p.style.color="red";
// })

//element.addEventListner("event name",function(){
//})
// function dblclick(){
//     p.style.color="yellow";

// }
// p.addEventListener("dblclick",dblclick);
// p.removeEventListener("dblclick",dblclick);

// let input=document.querySelector("input")

// input.addEventListener("input",function(val){//val->for datavalue that we press or input into the input bar
//     if(val.data!==null)//to remove null when we press backspace etc
//     console.log(val.data)//.data to get the originalvalue that we press

// })

// Change->event tab chalta hai jab aapka kio input, select or text area m change ho jaye

let sel=document.querySelector("select")
let device=document.querySelector("#device")

sel.addEventListener("change",function(val){
    device.textContent=`${val.target.value} device selected`
    console.log(val.target.value)
})