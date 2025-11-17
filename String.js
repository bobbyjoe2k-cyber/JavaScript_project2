/*
String Manipulation Functions:

Reverse a String: Write a function that reverses a given string.

Count Characters: Create a function that counts the number of characters in a string.

Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
*/

// Reverse a String: Write a function that reverses a given string.
// 1️⃣ Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
// ✅ Example Usage
const String = ("hello world"); {
}
console.log("Reversed:", reverseString(String));

// C:\Users\USER\Desktop\JavaScript_project2>node String.js
// Reversed: dlrow olleh


// Count Characters: Create a function that counts the number of characters in a string.
// 2️⃣ Count Characters
function countCharacters(str) {
  return str.length;
}
const text = ("hello world"); { 
}
console.log("Count:", countCharacters(text));
// Count: 11


// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
// 3️⃣ Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const sen = ("hello world from javascript"); { 
}
console.log("CapitalizeWords:", capitalizeWords("hello world from javascript"));
// CapitalizeWords: Hello World From Javascript