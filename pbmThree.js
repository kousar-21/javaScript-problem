//problem Three
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
function palindrome(data) {
   const sameData = data.split('').reverse().join("");
   if (sameData === data) {
      return true;
   }
   else {
      return false;
   }
}

// console.log(palindrome("madam"))
// console.log(palindrome("kousar"))
// console.log(palindrome("jaj"))
// console.log(palindrome("mobile"))
