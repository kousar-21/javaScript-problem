//problem Eight
// Write a function that capitalizes the first letter of each word in a string.
function firstLetter(data) {
   let first = data[0].toUpperCase();
   let fullData = first + data.slice(1)

   return fullData;
}

// console.log(firstLetter("hello world"))
// console.log(firstLetter("football is every thing to a football fan"))
// console.log(firstLetter("only money is real"))