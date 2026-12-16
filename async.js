console.log("Start");
setTimeout(()=>{
    console.log("Inside Timout");//callback function:another function is argument of another function
},2000);
console.log("End 1")
console.log("End");
//event loop: responisible for the coordination of async execution