// problem two
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
function countVowel(vowelData) {
   vowelData = vowelData.toLowerCase()
   const vowel = "aeiou"
   let count = 0
   for (const dat of vowelData) {
      if (vowel.includes(dat)) {
         count++
      }

   }
   return count
}

// console.log(countVowel("Programming"))
// console.log(countVowel("Cricket"))
// console.log(countVowel("James Bond"))