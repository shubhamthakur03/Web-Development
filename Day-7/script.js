//mouseover,mouseout


let abcd=document.querySelector("#abc");

abcd.addEventListener("mouseover",function() {
        abcd.style.backgroundColor = "yellow";
    });
abcd.addEventListener("mouseout",function(){
    abcd.style.backgroundColor = "red";
})