//object 
//key value 

const user ={
    name: "koaml",   // key : value // behind the seen key like name ,age store in string form 
    age: 20,
    emailid:"komalgy;@gmail.com",
    amount:2211 ,
   " home address": "jaipur"      // home address ke beech me space not allow to string me likha 
}
console.log(user);
console.log(user.age);
console.log(typeof user);
// CRUD operation=> create read update delete 

user.aadhar = 9732 ;     // insert //create
user.amount = 5000 ;     //update 
delete user.emailid ;    // delete
console.log(user);
console.log(user["name"]);   // as a string

const user2 = user ; 
user2.age = 90 ;       //age change in user

console.log(user); 

//only key print 
console.log(Object.keys(user));
//only print value
console.log(Object.values(user));
// both print keys and values 
console.log(Object.entries(user));

for(let keys in user ){
    console.log(keys,user[keys]);
} 


const name = user.name ; 
const age = user.age ; 

//object ko destructure krna 
const{name1 , age1 } = user ; 
console.log(name , age );

//destructuring of array
const arr = [10, 20 , 30 , 40 ];
const [first , second ] = arr ;
console.log(first , second); 


// for of loop array ke uper hi lga skte h in object 
const temparr = Object.keys(user) ; 
for(let keys of temparr){
    console.log(keys) ; 
}

const temparr1 = Object.values(user) ; 
for(let values of temparr1){
    console.log(values) ; 
}

for(let [keys,values] of Object.entries(user)){
    console.log(keys ,values);
}

console.log(Object.entries(user));
// [ 'name', 'koaml' ]
// [ 'age', 90 ]
// [ 'amount', 5000 ]
// [ ' home address', 'jaipur' ]
// [ 'aadhar', 9732 ]


//function call 
const user3={
    name: "komal",
    greeting: function(){
        console.log(`strike is coming soon ${this.name}`);
        return 20 ; 
    }
}
const va = user3.greeting();
console.log(va);

const user4 = {
    name:"goyal",
    age:19    
}
user4.greeting = user3.greeting; 
user4.greeting(); 
const va1 = user4.greeting();
console.log(va1);

//nested object 
// all key are store in string form and symbol 
// key ; string || symbol     // use of symbol library create krne me
const sym = Symbol("id") ; 

const user5= {
    name: "komal" ,
    age: 19 , 
    0: 1000 ,         // may be key insert in number form 
    6: " mohan" ,  
    [sym] : "hello",  // store in symbol form    
    address :{
        city:"karauli", 
        state:"raj" 
    }  

}
console.log(user[0]) ; 
console.log(user[sym]);
console.log(user5);

//shallow copy 
const user6 = {...user5} ; // indepent each other  // only one pr apply not apply in nested
user6.name = "kittu" ; 
user6.address.city = "jaipur"  // not apply in nested loop dependent each other
console.log(user6);
console.log(user5);

//deep copy 
const user7 = structuredClone(user5) ;   // independent with nested 
user7.address.city = "kota" ; 
console.log(user7) ; 