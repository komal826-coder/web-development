// async function github(){
// try{
// const response = await fetch("https://api.github.com/users");
// if(!response.ok){
//     throw new Error("data is not present");
// }
// const data =  await response.json();
// // console.log(data);
// // console.log("heloooo mr.")
// const parent = document.getElementsById("first");
// for(let user of data ) {

//     const element = document.createElement("div");
//     element.classList.add("user"); 

//     const image = document.createElement('img') ; 
//     image.src = user.avatar_url ; 

//     const username = document.createElement('h2') ; 
//     username.textContent = user.login ;

//     const anchor = document.createElement('a') ; 
//     anchor.href = user.html_url ; 
//     anchor.textContent = "visit profile" ; 

//     element.append(image, username, anchor) ; 
//     parent.append(element) ; 
// }
// }
// catch(error){
//     console.log(error);
// }
// }
// github();


//
async function userDetail(params){

    // const comment = await fetch("userComment");
    // const photos = await fetch("userPhoto");
    // const chat = await fetch("chat");       //one by one print 

    const[comment,photo,chat] = await Promise.all([fetch("userComment"),fetch("userPhoto"),fetch("chat")]);
}