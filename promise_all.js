let p1 = Promise.resolve("Student Data:");
let p2 = Promise.resolve("Marks Data");
let p3 = Promise.resolve("Result Data");

Promise.all([p1, p2, p3])
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });