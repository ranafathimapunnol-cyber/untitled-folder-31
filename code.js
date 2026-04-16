function reverseString(strg) {
  return strg.split("").reverse().join("");
}


const originalString = "OpenAI";
const reversedOriginalString = reverseString(originalString);
console.log(reversedOriginalString); // Output: "IAnepO"  

const inputString = "Hello, World!";
const reversedString = reverseString(inputString);
console.log(reversedString); // Output: "!dlroW ,olleH" 

const anotherString = "JavaScript";
const reversedAnotherString = reverseString(anotherString);
console.log(reversedAnotherString); // Output: "tpircSavaJ"

var emptyString = "";
var reversedEmptyString = reverseString(emptyString);
console.log(reversedEmptyString); // Output: ""

let palindromeString = "madam";
let reversedPalindromeString = reverseString(palindromeString);
console.log(reversedPalindromeString); // Output: "madam"

