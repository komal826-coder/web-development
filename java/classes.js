//prototype and classes  => inherit property 

const obj = { 
    name: " komal" ,
    age: 20 ,
    greet: function(){
        console.log("hello jii")
    }
};

console.log(obj) ; 
console.log(obj.name);
obj.greet() ; 
console.log(obj.hasOwnProperty("name"));
console.log(obj.hasOwnProperty("names"));
//console.log(obj.tostring());

const obj2 ={
    account:30 ,
}
console.log(obj2.account);
console.log(obj2.name) ;  //undefined

obj2.__proto__ = obj ;       // prototype 
obj2.__proto__.__proto__ ; 
console.log(obj2.name);    //komal

// array -> array.prototype -> object.prototype -> null 
// obj -> object.prototype ->null
// function -> function.prototypr -> object.prototype ->null


// same code different time 

// const obj1 ={
//     name:"komal" , 
//     age: 20 ,
//     greet:function(){
//         console.log (`hello ${this.name}`);
//     }
// }

// const obj3 ={
//     name:"komal" , 
//     age: 20 ,
//     greet:function(){
//         console.log (`hello ${this.name}`);
//     }
// }

// const obj4 ={
//     name:"komal" , 
//     age: 20 ,
//     greet:function(){
//         console.log (`hello ${this.name}`);
//     }
// }

// solution of baar baar code likhne ki problem ka 

class person{
    constructor(name , age){
        this.name = name ; 
        this.age = age ; 
    }

    sayHi(){
        console.log(`hi $(this.name)`); 
    }
}

const person1 = new person("kittuu" , 20) ;       
console.log(person1.name);
console.log(person1.age);
console.log(person1.sayHi());
console.log(person1);

const obj5 ={
    name:"rohit",
    age:30 ,
    greet: function(){

    }
};

console.log(obj5) ; 

class Customer extends person{               // inherit property 
    constructor(name,age,account,balance){
        super(name,age);
        this.account = account ; 
        this.balance = balance ; 
    }

    checkbalance(){
        return this.balance ; 
    }
}

const c1 = new Customer ( "mahan" , 30 , 5550);
console.log(c1) ; n