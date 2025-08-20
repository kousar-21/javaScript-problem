
//Problem nine
//Write a function that calculates the factorial of a number using a loop.
function factorial(data) {
   let number = 1;
   for (let i = 1; i <= data; i++) {
   number *= i
}
return number;
}

// console.log(factorial(5))
// console.log(factorial(12))
// console.log(factorial(19))