//forEach , filter , reducer ,map ,set 

const arr = [ 10 , 20 , 30 , 40 , 50 , 60 ] ; 

//forEach
let sum  = 0 ;
arr.forEach ((number,index,arr)=>{   // multiple argument 
    console.log(number,index,arr); 
    sum+=number ; 
})
console.log(sum);

//filter 
const newarr = arr.filter((number)=>number>25);
console.log(newarr) ;   


const arr1 = [ 10 , 20 , 30 , 40 , 50 , 60 ] ; 
//this = [ 10 , 20 , 30 , 40 , 50 , 60 ] ; 
//arr1.filtering = function(compare){ // use for single arr1

Array.prototype.filtering = function(compare){    //use for all 
    const ans = [] ;
    for(let num of this){
        if(compare(num)){
            ans.push(num) ; 
        }
    }
    return ans ; 
}
const newarr1 = arr1.filtering((num)=>num>25) ; 
console.log(newarr1) ; 


//mapping 
const arr2 = [ 10 , 20 , 30 , 40 , 50 , 60 ] ; 

const newarr3 = arr2.map((num)=>num*3);
console.log(newarr3);

//reducer 
//accumulator = sum 
//accumulator 
const arr3= [ 10 , 20 , 30 , 40 , 50 , 60 ] ; 
const totalprice = arr3.reduce((accumulator ,currenValue)=>{
    return accumulator+currenValue.arr3 ; 
},0);
console.log(totalprice);

//data structure :set = like a set but present unique value 

const arr5 = [10,20,30 ,10 , 40 , 20 ,10]  ; 
const s1 = new Set(arr5) ; 
s1.add(11) ; 
console.log(s1) ; 
console.log(s1.has(20)) ; 
console.log(s1.has(24)) ; 
s1.delete(10) ; 
console.log(s1.size) ; 
console.log(s1) ; 
const unique = [...new Set(arr5)]; 
console.log(unique);

for(let num of s1){
    console.log(num) ; 
}


//data structure: map 
const m1 = new Map([
    ['KOMAL',20],
    [2,"koml"] , 
    [true,77],
    [[10,1020,11],"komal"]
]);

m1.set({name:"komal", age:20},false);
console.log(m1);
console.log(m1.get("komal"));
console.log(m1.has("komal")); 
console.log(m1.delete(true)); 
console.log(m1.size);
for(let [keys,value] of m1){
    console.log(keys,value);
}
console.log(m1.clear) ; 





