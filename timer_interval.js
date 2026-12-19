let count=1;
let timer=setInterval(()=>{
    console.log(`Count  ${count}`);
    count++;
    if (count>10){
        clearInterval(timer);
    }
},5000);