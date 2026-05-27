
setInterval(()=>{

const result = document.getElementById('result');
// current date 
// olympic start date 

const currentTime = Date.now();
//mili second 
const birthdayTime = new Date(2026,5,30).getTime();

let timer = birthdayTime-currentTime ;

const day = Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24 ;

const hour = Math.floor((timer)/(1000*60*60));
timer%=1000*60*60 ;

const minute = Math.floor((timer)/(1000*60));
timer%=1000*60 ;

const second = Math.floor((timer)/(1000));
timer%=1000 ;

result.textContent = `${day}:Days ${hour}:Hour ${minute}:Minute ${second}:Second `;

},1000); 
