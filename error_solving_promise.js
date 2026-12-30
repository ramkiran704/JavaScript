let promise=new Promise((resolve,reject)=>{
    reject("Unable to retrieve student")
});
promise.then((result)=>console.log(result));
promise.catch((error)=>console.log(error))