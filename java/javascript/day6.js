//string 
const str1 = "komal goyal";         // not use bcoz no use in next line 
const str2 ='komalgirl';           
const day = 18 ;  
const str3 = `komal goyal is
 a girl ${day} year old `;   // use bcoz use in next line and other properties 

 console.log(str1 , str2 , str3) ; 

 const str =` hello komal goyal komal `;
 console.log(str.length) ;          // count with space 
 console.log(str[3]) ;
 
 // immutable not change in string 
//  srtr[2] = "s" ; 
//  console.log(str) ; 

// convert capital latter 
console.log(str.toUpperCase()); 

const a = str.toLowerCase();
console.log(a) ; 

console.log(str.indexOf('komal'));       /// give first index (komal)
console.log(str.lastIndexOf('komal'));    // give last index (komal)
console.log(str.indexOf('KOMAL'));          // capital small ka frk pdta hai 
console.log(str.includes('komal'));        // use for check value present or not 
console.log(str.includes('kittu')); 


//Slice  (katna)
console.log(str.slice(2,7)); 
console.log(str.slice(4)) ; 
console.log(str.slice(-6)) ; 
console.log(str.slice(-5,-2)) ; 

//  substring ( -ve index not note down ) 
console.log(str.substring(2,5)) ; 
 
const c = "komal" ; 
const d = "goyal" ; 
const e = c+" "+d; 
console.log(e) ; 

console.log(24+"komal") ; 
console.log(24+34+"komal") ;      // add 24+34 and then convert in string and add with komal 
console.log(24+"komal"+56) ; 
         
//replace 
console.log(str.replace("kom",'goy')) ;  // FOR ALL  place replace then use replaceAll 
console.log(str);  // original string me no change return always new string 

// trim => remove starting and ending space remove   
// trimStart => starting space remove 
//trimEnd => ending space remove 
const user= " komal goyal ";
console.log(user.trim()) ; 

//split  => split in array 
const names = "rohit, mohit,komal,ishika,pooja"; 
console.log(names.split(",")) ; // , ke bases pr split 

const name = "rohit mohit komal ishika pooja"; 
console.log(name.split(" ")) ; 

// Date 
const now = new Date(); 
console.log(now) ;        // gives utc time 

console.log(now.toString()); // give actual laptop time (system clockk hardware lavel)
console.log(now.toISOString()); 
console.log(now.toLocaleString()) ; 

// Local time chl rha h 
console.log(now.getDay()) ; 
console.log(now.getDate()); 
console.log(now.getMonth()) ; 
console.log(now.getFullYear()) ; 
console.log(now.getHours()) ; 
console.log(now.getSeconds()) ; 


//days: mon - tue(1 based)
// month : 0 1 -----

// year month date hour minute second millisecond 
const now1 = new Date(2026,1,8,6,30,15,234) ; 
console.log(now1);
console.log(now1.toString()); 

//timestamps
const now2 = Date.now();
console.log(now2);
//1772602131457 => milisecond 

const dates = new Date(1772602131457) ; // convert in date 
console.log(dates.toString()); 

const dates1 = new Date(0) ; // convert in date 
console.log(dates1.toString()); 