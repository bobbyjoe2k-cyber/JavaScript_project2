/*
Array Functions:

Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

Sum of Array: Create a function that calculates the sum of all elements in an array.

Filter Array: Implement a function that filters out elements from an array based on a given condition.
*/

// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
// 1️⃣ Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr);
}
const numbers = [3, 7, 1, 9, 4];
console.log("Maximum:", findMax(numbers));
// Maximum: 9

function findMin(arr) {
  return Math.min(...arr);
}
console.log("Minimum:", findMin(numbers));
// Minimum: 1

// Sum of Array: Create a function that calculates the sum of all elements in an array.
// 2️⃣ Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
const num = [3, 7, 1, 9, 4];
console.log("Sum:", sumArray(num));
// Sum: 24

// Filter Array: Implement a function that filters out elements from an array based on a given condition
// 3️⃣ Filter an array dased on a condition
function filterArray(arr, condition) {
  return arr.filter(condition);
}
const nums = [1, 2, 3, 4, 5, 6];
const evens = filterArray( nums, num => num % 2 === 0);
console.log(evens); 
// Output: [2, 4, 6]

