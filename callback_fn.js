function displayResult(name,callback){//callback function
    console.log("Student Name :"+name);
    callback();
}
function showMessage(){
    console.log("Result Generated");
}

displayResult("Ram",showMessage);