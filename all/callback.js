 //zomato application 

//  function placeorder(){
//     console.log("payment is in progress") ;

//     setTimeout(()=>{
//         console.log("payment is received and order get placed "); 
//     },3000)
//  }

//  function preparingorder(){
//     console.log("your food preparation started");

//     setTimeout(()=>{
//         console.log("your order is now prepared");
//     },3000)
//  }


//  //placeorder();  preparingorder();

const orderdetail = {
    orderId: 12323 ,
    food: ["pizza" , "biryani" , "coke" ],
    cost: 560 ,
    customer_name: "komal" ,
    customer_location: "sitapura",
    restaurent_location: "jagatpura"
}

function placeorder(orderdetail,Callback){
    console.log(`${orderdetail.cost} payment is in progress`) ;

    setTimeout(()=>{
        console.log("payment is received and order get placed "); 
        orderdetail.status = true ;
        Callback(orderdetail);
    },3000)
 }

 function preparingorder(orderdetail, Callback){
    console.log(`your food preparation started of ${orderdetail.food}`);

    setTimeout(()=>{
        console.log("your order is now prepared");
        orderdetail.token = 123 ;
        Callback(orderdetail);
    },3000)
 }

function pickuporder(orderdetail , Callback){
    console.log(`delivery boy on the way to pickup order from ${orderdetail.restaurent_location}`) ; 

    setTimeout(()=>{
        console.log("i have picked up the order");
        orderdetail.received = true ; 
          Callback(orderdetail);
    },3000)
}

function deliverorder(orderdetail){
    console.log(`i am on my way to deliver order ${orderdetail.customer_location}`) ; 

    setTimeout(()=>{
        console.log("order deliver succesfully ") ;
        orderdetail.delivery = true ; 
    },3000)
}

//callback Hell
placeorder(orderdetail,(orderdetail)=>{
    preparingorder(orderdetail ,(orderdetail)=>{
        pickuporder(orderdetail,(orderdetail)=>{
            deliverorder(orderdetail);
        });
    });
});
 //placeorder(preparingorder);
 
 