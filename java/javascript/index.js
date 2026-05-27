console.log("hello");


//variable kom kese bnate h 

let name="komal";         //let can be change value 
let age=20;
age = 19 ; 
console.log(name, age);

const account=1234;      //const = constant value not change
 //account=22;
console.log(account);


//old method
var a = 20;          //   same variable ko kitni bhi baaar define kr skte h 
a= 40;

if(true){            // scope ke bhar bhi run krta h no respect of scope 
    var a=70;
}

var b =20 ;             // global scope respect 

function fun(){                 //function scope respect  bhar exist nhi krta 
    var a =10; 
}

 console.log(a);


 //data type 
 //primitive data type => number , string , boolean , null , undefined , bigint , symbol 
  

 // number 
 let e = 10 ;
 let f = 2.36 ; 
 console.log(e,f);
 //type
 console.log(typeof e) ; 

 //string 
 let g="strike is coming ";
 let h = 'komal';
 console.log(g,h);
 //type
 console.log(typeof g) ; 

 //boolean 
 let login= true ; 
 let fa= false;
 console.log(login , fa);
//type
console.log(typeof fa) ; 

 //undefine
 let user;
 //const p:       // value deni hogi empty nhi chod skte 
 console.log(user)
 //type
 console.log(typeof user);

 //bigint // big integer
 let num = 2334453455657576n;  //8 bit me nhi aaata
 console.log(num) ; 
 //type
 console.log(typeof num);

 //null    //no value
 let weather= null ;
 console.log(weather) ; 
 //type
 console.log(typeof weather) ;   //=> object 

 //different b/w null and undefine 
 //let weatherr = current_weatherr("jaipur");
 // 25 
 // null 
 // undefine (store hi nhi h data )

 //symbol => use for unique thing

 const id1 = Symbol("id1") ; 
 const id2 = Symbol("id1") ; 
 console.log(id1) ; 
 console.log(id2) ; 
 console.log(id1 == id2) ; 
 //type
 console.log(typeof id2) ; 


 //non - primitive data type => array , onject , function 

 //array , object , function 
 //arrsy 
 let arr = [10 , 20 , "komal" , true];
 console.log(arr); 
 //type
 console.log(typeof arr) ;      // object type 

 //object 
 let obj ={
    name:"komal",
    account:12312,
    age:19,
    category:'gen'
 }
 console.log(typeof obj) ;        // object type 

 //function   // function ko variable ke ander bhi store kra skte h 
 function add(){
    console.log("hello") ; 
 }
 add();
 //type
 console.log(typeof add) ; 

 let s = function add(){
    console.log("hello") ; 
 }
  console.log(s) ; 
  s();
//type
console.log(typeof s) ; 


//primitive data type is immutable  => not change 
let A = 10 ;           // value not change only change the position of a 
A = 20 ; 
console.log(A) ; 

let str ="komal" ; // PROOF KI NOT CHANGE STR[0] KI VALUE CHANGE NHI HUI 
str[0] = "v" ; 
str = "mohan "   // new value ke liye new location create hoti h 
console.log(str) ; 

let B = 10 ; 
let C= B;
C=20; 
console.log(B,C) ;     // copy by value 


// non-primitive data type mutable hote h 
let arrr= [10 , 20 , 30 , 40 , 50] ;   //change ho gya 
arrr.push(90) ; 
arrr[0] = 400; 
console.log(arrr) ; 

let obj2={
    name:"komal" ,
    age: 19 
}
obj2.name="goyal" ; 
console.log(obj2.name ) ; 

let obj3 ={
    name:"komal",
    age:19
}
let obj4 = obj3 ;            // copy by reference 
obj4.name = "rohit" ; 
console.log(obj3) ;  