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
console.log(c1) ; 