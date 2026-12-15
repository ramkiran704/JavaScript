
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the first number: ", (a) => {
    rl.question("Enter the second number: ", (b) => {

        a = Number(a);
        b = Number(b);

        let sum = a + b;
        let diff = a - b;
        let mul = a * b;
        let div = a / b;

        console.log("Addition:", sum);
        console.log("Difference:", diff);
        console.log("Multiplication:", mul);
        console.log("Division:", div);

        rl.close();
    });
});
