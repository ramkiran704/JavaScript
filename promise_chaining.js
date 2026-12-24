Promise.resolve(10).
then(number=>{return number *2}).
then(number=>{return number+5}).
then(result=>{
    console.log(result);
});