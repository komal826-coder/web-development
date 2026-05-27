// async await
// aysnc function always return a promise 

// async function greet(){
//    // return "komal";

//    return new Promise((resolve,reject)=>{
//     //reject ("komal");
//     resolve ("komal");
//    })
// }
// const response = greet();
// // console.log(response);
// response.then((data)=>console.log(data))
// .catch((error)=>{
//     console.log("Error:",error);
// })



// fetch("https://api.g ithub.com/users")
// .then((response)=>response.json())
// .then((data)=>console.log(data));

//java does not wait anything 


// console.log("kello ji kese ho");async function github(){
// const response = await fetch("https://api.g ithub.com/users");
// const data =  await response.json();
// // console.log(data);
// // console.log("heloooo mr.")

// for(let user of data ) {

//     const element = document.createElement("div");
//     element.classList.add("user"); 

//     const image = document.createElement('img') ; 
//     image.src = user.avatar_url ; 

//     const username = document.createElement('h2') ; 
//     username.textContent = user.login 
// }
// }
// github();