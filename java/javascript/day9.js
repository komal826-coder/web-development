// //function 

// function greeting(){
//     console.log("hello komal goyal ") ; 
// }
// greeting() ; 

// function addnumber(num1 , num2,num3 = 0 ){  //default value zero
//     const sum = num1 + num2 ; 
//     console.log(sum) ; 
// }
// addnumber(3,8) ;
// addnumber(9 , 7) ; 

// function greeting1(){
//     console.log("hello komal goyal ") ; 
//     return 30 ; 
// }
// greeting1() ; 

// //rest operator 
// function addnumber(...num) {   // ... rest operator create array 
//     let sum = 0 ; 

//     for(let n of number){
//         sum = sum + n ;
//     }
//     console.log(sum) ; 
// }
// addnumber(2,3,4,4) ; 
// addnumber(2,33,44,55,11);
// addnumber(1,2) ; 

// const arr = [10,20,30,40,50] ;
// const arr2 = [30,50,70,45,10];

//     const [first,second,...num] = arr; 
// console.log(first ,second,num);

// const ans = [arr , arr2] ; 
// Console.log(ans) ; 
 
//function expression 
const addnumber9 = function(num1 ,num2){
    return num1+num2 ; 
}
console.log(addnumber9(3,4)) ;

//arrow function  // ()=>{}
const addnumber1= ()=>{
    console.log("heeo");
}
addnumber1();
const addnumber2 = (num3,num4)=>{
    return num3+num4;
}
console.log(addnumber2(3,4));

const addnumber3 = (num5,num6)=> num5+num6 ; 
console.log(addnumber3(3,4));

let arr9 =[10,4,7,3,1] ;
arr9.sort((a,b)=>a-b);
console.log(arr9);

const squreNumber= num8=> num8*num8 ;
console.log(squreNumber(6));

const greeting8 = ()=> ({name:"komal",age:20});
console.log(greeting8()) ;

//IIFE automatic call 
(function(){
    console.log("helloo");
})();

(()=> {
    console.log("hiiii");
})();


//call back function 
// passed as an argument to another function 
function greet(){
    console.log("hello kese ho") 
}
function dance(){
    console.log("i am dancer") ; 
}
function meet(callback){
    console.log("i am good to meet yoy")
    //greet() ; hard code not reuseable
    callback();
    // or code present hota 
    console.log("i have something new") ; 
}

meet(greet);        // 1st meet and then greet print
meet(dance) ; 
 
//without merge
// function zomatoorderplaced(){
//     console.log("we have started preparing your food") ; 
// }
// function payment(amount){
//     console.log(`${amount} payment has intilized`);
//     console.log("paymnent is received") ; 
//     zomatoorderplaced();

//     //gst : govt ; 
//     // rider payment ;
//     //company profit 
// }
// payment(500) ; 


//blinkit merge
function zomatoorderplaced(){
    console.log("we have started preparing your food") ; 
}
function blinkitorderplaced(){
    console.log("we have started preparing your food") ; 
}
function payment(amount,callback){
    console.log(`${amount} payment has intilized`);
    console.log("paymnent is received") ; 
    callback();

    //gst : govt ; 
    // rider payment ;
    //company profit 
}
payment(500,zomatoorderplaced) ; 
payment(300,blinkitorderplaced);
