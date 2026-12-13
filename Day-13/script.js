// local stoage->aapke browser ke ander data store karna jo ki browser band hone par bhi delete nahi hoga~5mb

//session storage-> ye aapka data tempralily store karta hai ki tab band hua data gya

//cookies-> ye bhi data store karta hai and aapka data broser ki cookies naam ki property mein save hota haiand aapka cookies concept kam deta hai or ye light data ke liya hita hai


//store karna
localStorage.setItem("name","shubham")
//get itm se fetch akrte ho
let val=localStorage.getItem("name")
console.log(val)
//remove
localStorage.removeItem("name")
//update ke liye set item hi use hota hai yadi phele se data hoga toh update kar dega 

localStorage.clear()


//same as session storage ~4kb

