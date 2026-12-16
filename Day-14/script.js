// scope -functional scope, global scope, block scope
// block scope->{}curly braces ke ander use ho sakti hai,agar kisi ke scope kae ander anhi ho toh global scope hoga
 //
// execution content 
// js sabse phele jiase hi aapka function dekat hai ko voh part m torta hia->memory phase  , exeution phase  ye poora hyptactial hota hai 
//sabse phele sapce allocate hota hai tab vahi par exceute hota hai

//leaxical scoping kahti hai ki aap kaha par physically availabale ho ye poori tarreke se depend krta haiki aap kya access kro pooge, js folow hota hi\

//  and dynamic scoping-> kaha se call kr rhe ho uspe depend ksrega ki kiya value milegi

// closure hota hai function jo ki kisi parent fnc ke andar ho aur andar vala function return ho raha ho or returning function use kare parent function ka kio variable
// fyade or nuskam
//pivate variable // global pollution 

// ye sach hai ki fuction ke khtm hone pe aapka fnc nad uske varible khtm hojata hia,par jab bhi closure banta hai to aapka fnc aur uske variable ka ek backlink banaya jaata hai aur uska naam hota hia [[environment]]   
// functon m save bhi karta hota hai tab value deta then after calling this



// function countforme(){
//     let c=0;
//     return function (){
//         c++;
//         console.log(c);

//     }
// }
//  let abc=countforme()
//  abc()
//  abc()
//  abc()
//  let abc1=countforme()
//  abc1()
//  abc1()
// abc1()


//encapsulation-> saves/hides the inner logic and give only demanded data 