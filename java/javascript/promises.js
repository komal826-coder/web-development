
// create promise 

const p1 = new Promise((resolve,reject)=>{

    resolve("hello");
    //reject("hiiii");
})
p1.then((responce)=>{
    console.log(responce);
})
.catch((error)=>{
    console.log(error);
})

fetch("https://api.g ithub.com/users")
.then ((responce)=>{

    console.log(responce);
    //failed 
    if(!responce.ok){
        throw new Error("data is not present in server");
    }
    return responce.json();
})
.then ((data)=>{
    //console.log(data);

    const parent = document.getElementById("first");

    for(let i = 0 ; i<data.length;i++){
        const image = document.createElement('img');
        image.src = data[i].avatar_url;
        image.style.height = "40px";
        image.style.width = "40px";

        parent.append(image) ;
    }
})

//error message handle 
.catch((error)=>{
    const parent = document.getElementById("first");
    parent.textContent = error.message ; 
})
//code chlega hi chlega   
.finally(()=>{
    console.log("i am doing cleaning");
})




const j1 ={
    name:"komal" ,
    age:23,
    address:"jaipur" 
}

//convert to json 
const jsonFormat = JSON.stringify(j1);

console.log(jsonFormat) ; 



//json format 
const jsonFormat1 = `{
"name":"komal",
"age":19,
"address":"jaipur"
}`;
 // convert java script object 

 const jsObject = JSON.parse(jsonFormat1);

 console.log(jsObject) ;   