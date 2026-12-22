// let promise=new Promise((resolve,reject)=>{
//     //operation
// });

//Example
let promise =new Promise((resolve,reject)=>{
    let paymentStatus=true;
    if (paymentStatus){
        resolve("Payment is Successfull")
    }
    else{
        reject("Payment Failed");
    }
})