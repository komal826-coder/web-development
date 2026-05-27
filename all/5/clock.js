

const div = document.querySelector('div');
setInterval(()=>{               // use for time run after one second 
    let time = new Date();
    div.textContent = time.toLocaleTimeString();
},1000);