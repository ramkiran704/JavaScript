
let promise =new Promise((resolve,reject)=>{
    resolve("operation is Successfull")
});

promise.then(result=>console.log(result)).catch(error=>console.log(error)).finally(()=>console.log("Promise Completed"))