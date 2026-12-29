const fs=require("fs");
console.log("Program Started");
fs.readFile('student.txt','utf8',(err,data)=>{
    if (err){
        console.log(err);
        return
    }
    console.log(data);
})
console.log("Program Ended");