//executation context 
//memory allocation 
//a = undefined 
//b = undefined 
//add number = fncode 
//sumresult1 = undefined 
//sumresult2 = undefined 

//execution phase 

var a = 10 ; 
var b = 20 ; 
function addnumber(num1 , num2){
    var sum = num1 + num2 ; 
    return sum ; 
}
var sumresult = addnumber(4,5) ; 
var sumresult2 = addnumber(a,b) ; 
console.log(sumresult);
console.log(sumresult2) ;