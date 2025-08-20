//problem seven
// Write a function that returns all even numbers from a given array.
function evenNumber(data) {
   let even = [];
   for (const dat of data) {
      if (dat % 2 === 0) {
         even.push(dat)
      }

   }
   return even;
}
// console.log(evenNumber([1, 2, 3, 4, 5, 6]))
// console.log(evenNumber([5, 4, 10, 63, 10, 4]))
// console.log(evenNumber([29, 52, 62, 43, 43, 29]))