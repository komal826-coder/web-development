// //this : class and object method 
// // strict mode vs non strict mode
// 'use strict' 

// var a = 10 ; 
// //b = 20 ;     // error 
// var b = 20 ;
// console.log(a,b) ; 

// // call apply bind , this point to the invoking object

// //in class constructor , this will point to newly create empty object

// //window object is a global object not a part of java script 
// //console.log(window)     ///error 

// // global object : in window it is called window , in node.js , it is called global
// //globalThis : points to global object of the envirnoment 

// console.log(global); // node.js(java script) global object 

// console.log(globalThis);

// // learn about This keyword 
 
// // this keyword in global scope : point out in node.js empty object and in browser point out on global object
// // arrow fnction take this keyword from it lexical envirnoment scope 

// 'use strict'
// console.log(this) ; 

// const user = {
//     name: "komal",
//     age:20 ,
//     greet:function(){
//         console.log(this);
//         console.log(`hi ${this.name}`);
//     }
// }

// const user2 = {
//     name:"mohit"
// }
// user2.greet = user.greet ; 
// user.greet();
// user2.greet();

// 'use strict'

// function greet(){
//     console.log(this);
// }
// greet();

// 'use strict'
// //reusable function 
// function greet(){
//     console.log(`hi${this.name}`);
// }

// function incrementAge(value,name){
//     this.age += value;
//     this.name = name ;
//     console.log(this.age);
//     console.log(this.name);
// }
// const user= {
//     name: "komal",
//     age:20 ,
// }
// const user2 = {
// name: "goyal",
// age:22,
// }
// // normal function : without strict mode , this will point to global object 
// // in strict mode: it will point to undefined 
// //greet();

// greet.call(user);
// greet.call(user2);
// incrementAge.call(user2,30) ; 
// //incrementAge.call(user,10 , "mohan");
// incrementAge.apply(user,[10 , "mohan"]); // array formet 
// const inst = incrementAge.bind(user,10 , "mohan");    // bind with 10 and mohan 
// inst() ;                   // any time run 
// console.log(inst);                                                                                


// //class 
// class person{
//     constructor(name,age){
//         this.name = name ; 
//         this.age = age ; 
//     }
// }
// //this{} = { name: "kittu" , age : 89}

// const p1 = new person("kittu", 89) ;
// console.log(p1) ; 


// //arrow function : this does not for arrow function 
// // , lexical environment scope 
  
// 'use strick'

// const greet = ()=>{
//     console.log(this) ; 
// }

// greet() ; 

// 'use strict'
// const user3={
//     name:"kiyyy",
//     greet:function(){
//         function meet(){
//         console.log(this) ; 
//         }
//         meet() ; 
//     }
// }
// user3.greet() ; 


//// stopwatch 
//'user strict '

// const stopwatch = {
//     second : 0 ,
//     start: function(){

//         setInterval (function(){
//             this.second++ ;
//             console.log(this.second) ; 
//         },1000);
//     }
// }

// const stopwatch = {
//     second : 0 ,
//     start: function(){
//         console.log(this);
//         setInterval (()=>{
//             this.second++ ;
//             console.log(this.second) ; 
//         },1000);
//     }
// }
// stopwatch.start() ; 


// const user ={
//     name: "koaii",
//     greet:()=>{
//         console.log(this);
//     }
// }
// user.greet();

// const button = document.getElementById("first");

// button.addEventListener('click',()=>{
//     console.log(this);
// })

// button.addEventListener('click',function(){
//     console.log(this);
// })


// // this keyword: global scope in node js: {}
// // window : window object 

// // function : this keyword , if someone invoke the method or function , this will point to that
// // normal function: when no one is invoking it ,

// // non strict : global object for node and browser 
// // strict mode: undefined 

// // arrow function : it takes this from its lexical envirnoment 

// console.log(this);