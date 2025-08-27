// STRING MANUPULATION FUNCTION
// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}// Example:
console.log(reverseString("hello")); // "olleh"

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}// Example:
console.log(countCharacters("hello")); // 5

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}// Example:
console.log(capitalizeWords("hello world from javascript"));
// "Hello World From Javascript"

// ARRAY FUNCTION
// 1. Find Maximum Value in an Array
function findMax(arr) {
  return Math.max(...arr);
}
// 1a. Find Minimum Value in an Array
function findMin(arr) {
  return Math.min(...arr);
}// Examples:
console.log(findMax([3, 7, 2, 9, 5])); // 9
console.log(findMin([3, 7, 2, 9, 5])); // 2

// 2. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}// Example:
console.log(sumArray([1, 2, 3, 4, 5])); // 15

// 3. Filter Array (example: filter out even numbers)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}// Example: keep only odd numbers
console.log(filterArray([1, 2, 3, 4, 5], num => num % 2 !== 0));
// [1, 3, 5]

// MATHEMATICAL FUNCTIONS
// 1. Factorial
function factorial(n) {
  if (n < 0) return undefined; // factorial not defined for negative numbers
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}// Example:
console.log(factorial(5)); // 120


// 2. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false; // 0, 1, negatives are not prime
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}// Examples:
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false


// 3. Fibonacci Sequence
function fibonacci(n) {
  let sequence = [0, 1];
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return sequence;

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i-1] + sequence[i-2]);
  }
  return sequence;
}// Example:
console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]


