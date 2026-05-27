const quotes = ["I believe we are here on the planet Earth to live, grow up and do what we can to make this world a better place for all people to enjoy freedom." ,
"To love oneself is the beginning of a lifelong romance." ,
"Sometimes the most important thing in a whole day is the rest we take between two deep breaths.",
"Knowing how to be solitary is central to the art of loving. When we can be alone, we can be with others without using them as a means of escape.",
"Time you enjoy wasting is not wasted time.",
"Self-care is how you take your power back."

];
const button = document.querySelector('button') ; 
const quote = document.querySelector('h1') ; 

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*6);
    quote.textContent = quotes[index] ; 
});