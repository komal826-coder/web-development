// Number 

let a = 10 ;
let b = 345.6821 ; 
let c = b.toFixed(1) ; 
console.log(c) ; 
console.log(typeof c);   //string
console.log(b.toPrecision(6)); 
console.log(b.toString()) ;      //convert string 

let A = 10 ;
let B = 345.6821 ; 
console.log(B.toFixed(1)) ; 

let C = 10 ;
let D = 345.6821 ; 
D.toFixed(1) ; 
console.log(D) ; 

let e = new Number(20) ;  
let f = new Number(20) ; 
console.log(e); 
console.log(typeof e) ;     //object
console.log(e == f);  // gives false because not a same object 

let obj1={
    name:"rohit"
} 
let obj2 = obj1 ;         //reference copy 
console.log(obj1 == obj2 ) ;  // true 

// Non Primitive : reference bases pe compare (object)
// Primitive : copy by value (data)


// reference main reason 
console.log(Boolean(new Number(0))); 
console.log(Boolean(new Number(10))) ; 
console.log(Boolean([])) ; 
console.log(Boolean(null)) ; 
console.log(Boolean(0)) ; 
console.log(Boolean(10)); 

// Math 
console.log(Math.abs(-4)) ;  // absolute 
console.log(Math.PI) ; 
console.log(Math.LN10) ; 
console.log(Math.SQRT2) ; 
console.log(Math.ceil(6.3));
console.log(Math.floor(6.3));
console.log(Math.log10(20));
console.log(Math.max(20,24,25,22));
console.log(Math.random());     // (0,1]:  it will generate value between 0 and 1 , where 0 is include but 1 is not include 

 // game (0 to 9)
 console.log(Math.floor(Math.random()*10));

 //game( 1 to 6) 
 console.log(Math.floor(Math.random()*6)+1);  // Math.random()*totalNumber00foutcome + shift 

 // game(15 to 25 )
 console.log(Math.floor(Math.random()*11)+15) ;

 // formula => Math.floor(Math.random()*(max-min+1))+min

 // OTP generate : 4 digit : 1000 - 9999

 console.log(Math.floor(Math.random()*9999-1000+1)+1000 ); // not secure      

 // crpto mac otp wala part fir se dekhna h 