const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? "Error: Division by zero" : a / b);
function calculate(num1, operator, num2) {
    switch (operator) {
        case '+':
            return add(num1, num2);
        case '-':
            return subtract(num1, num2);
        case '*':
            return multiply(num1, num2);
        case '/':
            return divide(num1, num2);
        default:
            return "Error: Invalid operator";
    }
}

console.log(calculate(10,'+',5));  
console.log(calculate(10,'-',5));  
console.log(calculate(10,'*',5));  
console.log(calculate(10,'/',2));  
console.log(calculate(10,'/',0));  
