//create element 
console.log("hello komal") ;
const newElement = document.createElement("h2") ; 
//console.log(newElement);

newElement.textContent = "information technology" ;
newElement.id = "second" ; 
newElement.style.backgroundColor="brown";
console.log(newElement); 

//select element 
const element = document.getElementById("first") ; 
console.log(element);
element.after(newElement);

const newElement2 = document.createElement("h3") ;
newElement2.textContent = " diwali aa rhi h ";
// newElement2.className = "diwali" 
// newElement2.className += " holi" ;
newElement2.classList.add("diwali");     //use classlist for multiple name 
newElement2.classList.add("holi") ; 
newElement2.classList.remove("holi") ; 
newElement2.id = "third"; 

//style 
newElement2.style.backgroundColor = "pink" ; 
newElement2.style.fontSize = "20px" ; 

//before 
element.before(newElement2) ; 
document.body.append(newElement2) ; 
//new attribute 
newElement.setAttribute("hello","ji") ; 
console.log(newElement2.getAttribute("hello")) ;
console.log(newElement2.getAttribute("id")) ;
console.log(newElement2.getAttribute("id")) ;
console.log(newElement2) ; 

//listing 
// append krana h children ko unorder list me 
const list = document.createElement("li") ; 
list.textContent ="milk"  ;

const list2 = document.createElement("li") ; 
list2.textContent = "cake" ;

const list3 = document.createElement("li") ; 
list3.textContent = "halwa" ; 

const list4 = document.createElement("li") ; 
list4.textContent = "paneer" ; 

const unorderElement = document.getElementById("listing") ;
unorderElement.append(list) ; 
//unorderElement.append(list , list2) ; 
unorderElement.append(list2) ; 
unorderElement.prepend(list3) ;

console.log(unorderElement) ;

//select milk 
unorderElement.children[1].after(list4) ; 


//another method 
const arr = ["milk" , "kitkat" , "tea" , "fruits" , "sweets"] ;
//const unorderElement1= document.getElementById("listing") ; 
//use for help taki baar baar ui na chle 
const fragment = document.createDocumentFragment() ; 

for( let food of arr){
    //list create
    const list = document.createElement("li") ; 
    list.textcontent = food ; 
    //not use this line 
//    unorderElement.append(list) ; 
   fragment.append(list) ; 
}
unorderElement.style.backgroundColor = "pink" ; 
unorderElement.append(fragment) ; 

const s1 = document.getElementById("first") ;
s1.remove() ; 

const month = document.getElementById("ten") ; 
console.log(month) ; 
console.log(month.children) ; //modern type
console.log(month.childNodes) ; //old type

const lister = document.createElement("li") ; 
////only content as a text not html      // always use this 
//lister.textcontent = "HELP" ; 
////content as a html all tag apply html   //not use 
lister.innerHTML = "<h2>help<\h2>" ; 
month.prepend(lister) ; 
month.insertAdjacentElement("afterbegin",lister);
