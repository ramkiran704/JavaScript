const fs=require('fs');
fs.writeFile("message.txt","HI I am Ram Kiran",(err)=>{
    if (err){
        console.log(err);
        return;
    }
    console.log("File Created Successfully");
});