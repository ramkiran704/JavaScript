try {
    let a = 10/0;
    throw new Error("Division by zero is not allowed");

    console.log(a);
}
catch(error) {
    console.log("Error Occured");
    console.log(error.message);
}