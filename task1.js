let op = prompt("Enter operation (+, -, *, /):");
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let res;

if (op === "+") res = num1 + num2;
else if (op === "-") res = num1 - num2;
else if (op === "*") res = num1 * num2;
else if (op === "/") res = num1 / num2;

console.log(res);
document.getElementById("result").innerHTML= num1 + " " + op + " " + num2 + " = " + res;
