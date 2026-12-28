let timer=setTimeout(()=>{
    console.log("This will not executed");
},3000);
clearTimeout(timer);//timer is cancelled 
console.log("Timer Cancelled");