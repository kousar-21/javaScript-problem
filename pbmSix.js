//problem six
// Write a function that returns the sum of all numbers in an array.
function sumNumbers(data) {
   let sum = 0;
   for (const dat of data) {
      sum += dat
   }
   return sum
}

// console.log(sumNumbers([1, 2, 3, 4]))
// console.log(sumNumbers([5, 4, 10, 63, 10, 4]))
// console.log(sumNumbers([29, 52, 62, 43, 43, 29]))