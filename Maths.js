
// Mathematical Functions:
// Factorial: Write a function to calculate the factorial of a given number.
// Prime Number Check: Create a function to check if a number is prime or not.
// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )



// Factorial: Write a function to calculate the factorial of a given number.
// 1️⃣ Factorial
function factorial(n) {
  if (n < 0) {
    throw new Error("Factorial is not defined for negative numbers");
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

let num = (5);
let result = factorial(num); {

}
console.log(factorial(num));  
// 120

// Prime Number Check: Create a function to check if a number is prime or not.
// 2️⃣ Prime Number Check
function isPrime(n) {
  if (n <= 1) {
    return false;
  }
  if (n === 2) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }
  const limit = Math.sqrt(n);
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
const num1 = (11);
const results = isPrime(num1); {

}
console.log(isPrime(num1));
// true

const fig = (12);
const outcome = isPrime(fig);{
}
console.log(isPrime(fig));
// false


// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )
// 3️⃣ Fibonacci Sequence (generate first count terms)
function generateFibonacci(count) {
  if (count <= 0) {
    return [];
  }
  if (count === 1) {
    return [0];
  }
  const fib = [0, 1];
  for (let i = 2; i < count; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
}
let count = (7); 
let fibSequence = generateFibonacci(count); {

}
console.log(generateFibonacci(7));
// [0,1,1,2,3,5,8]