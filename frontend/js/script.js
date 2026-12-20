// Exercise 1 – Variables
const username = "Yogesh";
let age = 25;
const country = "India";
let isLoggedIn = true;

console.log(username);
console.log(age);
console.log(country);
console.log(isLoggedIn);

// Exercise 2 – Operators
const num1 = 20;
const num2 = 5;

console.log(num1 + num2); // Addition: 25
console.log(num1 - num2); // Subtraction: 15
console.log(num1 * num2); // Multiplication: 100
console.log(num1 / num2); // Division: 4

// Exercise 3 – Conditions
const passwordLength = 8;

if (passwordLength >= 6) {
  console.log("Password length accepted");
} else {
  console.log("Password too short");
}

// Exercise 4 – Functions
function checkLogin(username) {
  console.log("Welcome, " + username);
}

checkLogin("Yogesh");
