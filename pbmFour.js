// problem Four
// Write a function that takes an array of numbers and returns the largest number.
function largestNumber(data) {
   let large = data[0];
   for (const dat of data) {
      if (large < dat) {
         large = dat;
      }
   }
   return large;
}

// console.log(largestNumber([5, 1, 9, 3]))
// console.log(largestNumber([30, 25, 19, 50]))
// console.log(largestNumber([115, 109, 85, 93]))