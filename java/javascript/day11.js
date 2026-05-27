//scope and closure and higher order function 
// let or const 
//global scope  => accessible to everyone 
//functional scope => accessible only to that function 
//block level scope => accessible only to that block 
// var not respect block level scope 


//closure => a function that remembers variables from its outer scope even after the outer function has finished executing 


const a = 10 ;   //global scope 
const b = 20 ; 

if(true) {
    console.log(b) ; 
}
function greet(){
    let c = 30 ;    //functional scope 
}
if(true){
    let d = 40 ;  // block level scope 
}
console.log(a) ; 
//console.log(c) ;  // not possible 
greet() ;  

let global = 40 ; 

function greet1(){
    let global = 60 ; 
    console.log(global) ; 


function meet(){
    console.log(global) ; 
}
meet();
}
greet1() ; 

function createcounter(){
    function increment(){
        console.log("i am komal goyaL") ; 
    }
    return increment;  //reference 
    return increment();
}
const count = createcounter();
//console.log(count);
count();


function createcounter1(){
    let countt = 0 ;       //outer scope variable   //execute hone ke baad iski memory stack se heap me store kr dete h 
    function incre(){          //closure use to not direch access
        countt++ ; 
      return countt;
    }
      return incre;    //reference
}

const count1= createcounter1() ; 
console.log(count1());
console.log(count1());
console.log(count1());


// let balance = 300 ;   // direct access h iska isko private bnana h 
// let user = {
//     deposit: function(amount) {
//         if(typeof amount== "number" && amount>0){
//             balance += amount ; 
//             return balance ;
//         }
//     },
//      withdrow: function(amount) {
//         if(typeof amount== "number" && balance >= amount ){
//             balance -= amount ; 
//             return this.balance ;
//         }
//     },
//     getbalance: function(){
//         return balance;
//     }
    
// }
// console.log(user.deposit(200)); 
// user.balance="komal" ; 
// console.log(user.getbalance());

//method ko access (function)
//balance: usko directly access nhi 

function createbankaccount(){
    let balance = 300 ;     //private access

const user = {
    deposit: function(amount) {
        if(typeof amount== "number" && amount>0){
            balance += amount ; 
            return balance ;
        }
    },
     withdrow: function(amount) {
        if(typeof amount== "number" && balance >= amount ){
            balance -= amount ; 
            return this.balance ;
        }
    },
    getbalance: function(){
        return balance;
    }
}   
return user ; 

}
const customer = createbankaccount();
console.log(customer.deposit(200));


// higher order function 
// function double(){
//     function execute(){
//         console.log("koammki") ;
//     }
//     return execute ; 
// }
// const n = double();
// n();

// function double(value){
//     function execute(num){
//         return value*num ; 
//     }
//     return execute ; 
// }
// const n = double(20);
// console.log(n(4));