//Event-Bubbling
//jispe event aayegaagar uspar listner nahi hua tob hamara event oske parent par listner dundega aur aaise karte hue upar ki tarf move karega

//agr kisi par event occur hua tabh bhi oh apne parent par jayega
//niche se upar jaiega


  let ul=document.querySelector("ul");
  ul.addEventListener("click",function(dets){
    dets.target.classList.toggle("ull");
  });

//    dets.target.classList.add("ull");
// dets.target.style.textdecoration="line-through"