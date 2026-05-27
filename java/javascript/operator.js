//operator 
//arithmatic

console.log(2+5);
console.log(2-5); 
console.log(2*5); 
console.log(6/2);
console.log(5%2);
console.log(5**3);  // 5*5*5

//assignment operator 
let x = 20 ;
let y = 10;
x = x+y ;            // x+=y ;
y = x-y ;            //x-=y;
z = x*y ; 
console.log(x) ; 
console.log(y) ; 
console.log(z);

//comparison operator 
let A = 10 ;
let B = 20 ; 

console.log(A>B) ; 
console.log(A<B) ; 
console.log(A<=B) ; 
console.log(A>=B) ; 
console.log(A==B) ;  // no type matter automatically convert in same type 
console.log(A===B) ; // type check ( dono ke type same hone chahiye ===, uske baad comparison krega )

//number and string comparison (string convert number) 
let Z = "120" ; //STRING CONVERT IN NUMBER
let S = Number(Z) ; 
console.log(S) ; 
console.log(typeof S);

let C = "123rt" ; 
let D = Number(C) ; 
console.log(D) ;        // output = NaN (not a number) 
console.log(typeof D) ; 

// NaN = not a number (type of it is number) ; 

// number -> string 
let F= 10 ; 
let E = String(F) ;
console.log(E) ; 
console.log(typeof E) ; 

// boolean -> number
console.log(Number(true)) ; 
console.log(Number(false)) ; 

console.log(Number(null)) ; 
console.log(Number(undefined)) ; 

console.log(String(true)) ; 
console.log(String(null)) ; 
console.log(String(undefined)) ; 

console.log(Boolean(10)) ;    //true
console.log(Boolean(-10)) ;    //true 
console.log(Boolean(0)) ;      //false
console.log(Boolean("hello world")) ;  //true
console.log(Boolean("")) ;    //false
console.log(Boolean(" ")) ;  //true 

// computer science challenge 
let p= 0.1 ; 
let q= 0.2 ; 
let r = p+q ; 
console.log(r) ;        
console.log(r == 0.3) ; //false because answer is 0.30000000000004 
// this problem create because computer first convert value in binary number 
//solve this problem by the help of store value in string 

let P= "0.1" ; 
let Q= "0.2" ; 
let R = P+Q; 
console.log(R) ; 


// logic based rules 

// 1: null is loosely equal to undefined only 
console.log(null == undefined ) ; 
console.log(null === undefined ) ; 
console.log(null == 0) ; 
console.log(null == "") ; 
console.log(null == false) ; 
console.log(null == true ) ; 

// >,<,>=,<= ( null --> number(0) , undefined --> nan)
console.log(null>=0) ; 
console.log(null<=0) ; 
console.log(null>0) ; 
console.log(null<0) ; 
console.log(null>=undefined); 
console.log(undefined>=0) ; 

console.log("Rohit">"Mohit") ;   // check by ASCII value R = 82 > M = 77
console.log("Rohit">"mohit") ;   // R = 82 AND m = 109

console.log(10>= true) ;  //boolean convert in number true ==> 1 ;

// ek koi bhi type hai , usko ager muje compare karna hai dusre kisi type se dono number main convert honge 
 console.log(null>="") ; 
console.log(NaN = NaN) ; 


//FOR LOOP 
// post increment :i++
// post decrement :i--

for(let j = 0 ; j<10; j++) {
    console.log(j) ; 
}


//while loop 
let i = 0 ; 
while(i<=10) { 
    console.log(i) ; 
    i++;
}

//do while 
let k = 0 ; 
do{
    console.log(k) ;
k++;
}while(k<10) ; 

//if elde condition 
let age = 20 ; 
if(age>=18) {
    console.log("eligible for vote") ; 
}
else{
    console.log("not eligivle for vote") ; 
}

// young , olg , kid 
let Age = 20 ; 

if(Age<18) {
    console.log("kid") ; 
}
else if(Age>=60){
    console.log(old) ; 
}
else{
    console.log("young") ; 
}


//logical operator 
//&& , ||

console.log(true&&true) ; 
console.log(true&&false) ; 
console.log(false&&true) ; 
console.log(false&&false) ; 

console.log(true||true) ; 
console.log(true||false) ; 
console.log(false||true) ; 
console.log(false||false) ; 


//&& logical and 
let W = "rohit" ;   // in boolean rohit value true 
let X = "mohit" ;   // 2nd value output aa ajti hai
let O = W&&X ; 
console.log(O) ; 

// let w = "";      // empty space value is false  output is empty 
// let u = "mohit" ; 
// let v = w&&u ; 
// console.log(v) ; 

// && : if first value is false , it will return the first value
// if first value is true , it will return second value 


let w = "mohit";      // empty space value is false  output is empty 
let u = "" ; 
let v = w&&u ; 
console.log(v) ; 

//  logical or || or 
let ar = 10 ; 
let br = 20 ; 
console.log(ar||br) ; 

let cr = 0 ; 
let dr = 20 ; 
console.log(cr||dr) ; 

// || : if first value is true , it will return the first value
// if first value is false, it will return second value 

//!= (not equal to) 
console.log(4!=5) ; 
console.log(5!=5) ; 

// & , | 
console.log(3&5) ;   // 3 => 0011 , 5 => 0101  output => 0001  = 1 
console.log(2&0) ;   // 2 => 0010 , 0 => 0000 output  => 0000  = 0 
console.log(0&2) ;   // 0 => 0000 , 2 => 0010 output  => 0000  = 0 
console.log(2&3) ;   // 2 => 0010 , 3 => 0011 output => 0010   = 2 

console.log(3|5) ;   // 3 => 0011 , 5 => 0101  output => 0111  = 7 
console.log(2|0) ;   // 2 => 0010 , 0 => 0000 output  => 0010  = 2
console.log(0|2) ;   // 0 => 0000 , 2 => 0010 output  => 0010  = 2
console.log(2|3) ;   // 2 => 0010 , 3 => 0011 output => 0011   = 3

