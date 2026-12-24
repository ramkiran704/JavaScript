function getStudent(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let student ={id:101,name:"ram",mark:85};
            resolve(student);
        },2000)
        
    });
}
getStudent().then(student=>{console.log(student);}).catch(error=>{console.log(student)});