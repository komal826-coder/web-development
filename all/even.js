// function handleClick(){                                  // not use this method bcoz write help to html 
//     const element = document.getElementById("first") ;
//     element.textContent = "yes, i am"; 
// }

const element = document.getElementById("first") ; 
// element.onclick = function handleclick(){          //not use this method bcoz override 
//     element.textcontent = " yes , i am ";
// }
// //override 2nd on 1st 

// element.onclick = function handleclick(){
//     element.textcontent = " no, am not here ";
//}

element.addEventListener('click',()=>{            //callback function // best use  method
    element.textContent = "i am not present " ; 
})

element.addEventListener('click',()=>{        //dbclick , mouseenter , click , mouseleave     //callback function // best use  method
   // element.textContent= "i am best " ; 
    element.style.backgroundColor="pink" ; 
})

// //single single 
// const child1 = document.getElementById("child1") ; 
//     child1.addEventListener('click',()=>{
//         child1.textContent = "i am crickter" ; 
//     })

    // loop use 
const parent1= document.getElementById("parent") ; 
console.log(parent1.children);
 
//remove 
function handleClick(e){
    e.target.textContent = " i am hostaller";
    parent1.removeEventListner('click',handleClick);
} 
parent1.addEventListner('click',handleClick);



//second method
parent1.addEventListner('click',(e)=>{
    console.log(e.target) ;
e.target.textcontent="i am hostaller" ;
})

//first method 
// for(let child of parent1.children){
//     console.log(child);
//     child.addEventListener('click',()=>{
//         child.textcontent="i am hostaller";
//     })
// }


//bubbling method 
const grandparent = document.getElementById("grandparent") ; 
grandparent.addEventListener('click',(e)=>{
    console.log(e);   // whole information provide 
    console.log(e.target);    // trigger element bta deta h 
    console.log("grandparent is clicked") ; 
},false)

// const parent = document.getElementById("parent") ; 
// parent.addEventListener('click',(e)=>{
//     console.log(e) ; 
//     e.stopPropagation    //stop bubbling 
//     console.log("parent is clicked ") ; 
// },false)

// const child = document.getElementById("parent") ; 
// child.addEventListener('click',()=>{
//     console.log("child is clicked ") ; 
// },true)

//false,true => capture phase on ya off 
//false => print bubbling phase 
//true => print capture phase 
//capture phase on hai : top to down aaoge : us time pe event ko trigger kar diya jaayega 
//capture phase off hai : down to up (bubblingh phase me trigger kiya jayega )