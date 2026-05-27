// ARRAY 

let marks =[100,20,40,60,50] ; 
console.log(marks) ; 
console.log(marks.length) ; 

let arr = [122, 30, "komal" , true] ; 
console.log(arr); 
console.log(arr[0]) ; 

console.log(typeof arr) ; 
// mutable = changeable 

// value change 
arr[1] = 50 ; 
console.log(arr) ; 

// push : insert element at end 
arr.push(80) ; 
arr.push("strike") ; 
console.log(arr); 

// pop : delete element from end 
arr.pop(); 
console.log(arr) ; 


// not a better method 
//starting se add kar skte h ( unshift) 
arr.unshift(10) ; 
arr.unshift(20) ;
console.log(arr) ; 

// delete kar skte hai starting se (shift) 
arr.shift() ;
 console.log(arr) ;   

 let arr1 =[10,20,30,40,50,60];

//  for(let i =0 ; i<= arr1.length; i++) {
//     console.log(arr1[i]) ; 
//  }

for(let num of arr1) {
    console.log(num) ;
}

let arr2 =[12,34,56,77,88];
let arr3 = arr2;
arr3.push(90) ; 
console.log(arr3) ; 

// copy by reference 
//object (non primitive ) : copy by reference hote  h address not change 

//splice
const arr4 =[10,20,30,40,50] ; 
const arr5 = arr4.slice(2,4) ; 
console.log(arr4) ;             // original not change slice 
console.log(arr5) ; 

console.log(arr4.splice(1,3)) ;   // original me change splice 

const arr6 = arr4.splice(1,3) ; 
console.log(arr4); 

const arr7 = arr4.splice(1,3,"komal",19); 
console.log(arr4) ; 

//concat 

const arr8 = [10,20,30,40,50] ;
const arr9 = ["komal" , 19 , true ] ;
const arr12 = [90 , 9 ,false]; 
const arr10 = arr8.concat(arr9) ; 
console.log(arr10); 

const arr13 = [arr8,arr9,arr12];     // output show in array form 
console.log(arr13) ;           

// spread operator 
const arr11 =[...arr8,...arr9,...arr12];   // bracket delete
console.log(arr11); 
