
//Problem Five
// Write a function that removes all duplicate numbers from an array.
function removeDuplicate(data) {
   let newData = []
   for (const dat of data) {
      if (!newData.includes(dat)) {
         newData.push(dat)
      }
   }
   return newData;
}
// console.log(removeDuplicate([1, 2, 2, 3, 4, 4]))
// console.log(removeDuplicate([5, 4, 10, 63, 10, 4]))
// console.log(removeDuplicate([29, 52, 62, 43, 43, 29]))