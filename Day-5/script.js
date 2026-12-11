let btn=document.querySelector("#btn");
let file=document.querySelector("#fileinp")


btn.addEventListener("click",function(){
    fileinp.click();
});
 fileinp.addEventListener("change",function(dets){
    if(dets.target.files){
         btn.textContent=dets.target.files[0].name
        }
 });