# Day 4 – JavaScript Fundamentals

## 1. Objective

The objective of Day 4 was to understand JavaScript fundamentals and learn how to write basic JavaScript programs for the LoginLab project.

## 2. What is JavaScript?

JavaScript is a programming language used to make webpages interactive and dynamic.

- HTML provides webpage structure.
- CSS handles webpage styling.
- JavaScript handles webpage behaviour and functionality.

## 3. Connecting JavaScript to HTML

Created an external JavaScript file:

`frontend/js/script.js`

Connected it to the HTML page using:

```html
<script src="js/script.js"></script>
```

Learned how to use `console.log()` to display messages in the browser developer console.

## 4. Variables

Learned three ways to declare variables:

- `let` – Used for variables whose values can change.
- `const` – Used for variables that should not be reassigned.
- `var` – Older variable declaration method.

Practiced storing different values:

```javascript
const username = "Yogesh";
let age = 25;
const country = "India";
let isLoggedIn = true;
```

## 5. JavaScript Data Types

Learned the following data types:

| Data type | Example |
|---|---|
| String | `"Yogesh"` |
| Number | `25` |
| Boolean | `true` |
| Undefined | `undefined` |
| Null | `null` |

Also learned about the `typeof` operator to identify data types.

## 6. Operators

Practiced arithmetic operators:

- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)
- Modulus (%)

Also learned comparison operators, including:

- `==`
- `===`
- `!=`
- `!==`
- `>`
- `<`
- `>=`
- `<=`

## 7. Conditional Statements

Learned how to use `if` and `else` statements to make decisions.

Practical example:

```javascript
const passwordLength = 8;

if (passwordLength >= 6) {
    console.log("Password length accepted");
} else {
    console.log("Password too short");
}
```

Output:

```text
Password length accepted
```

## 8. Functions

Learned how to create reusable blocks of JavaScript code using functions.

Practical example:

```javascript
function checkLogin(username) {
    console.log("Welcome, " + username);
}

checkLogin("Yogesh");
```

Output:

```text
Welcome, Yogesh
```

Learned the difference between function parameters and arguments.

## 9. Practical exercises completed

### Exercise 1 – Variables
Created variables for username, age, country and login status.

### Exercise 2 – Operators
Performed addition, subtraction, multiplication and division using two numbers.

### Exercise 3 – Conditions
Used an if-else statement to check password length.

### Exercise 4 – Functions
Created a function that accepts a username and displays a welcome message.

All four exercises were completed successfully.

## 10. Git commands practiced

```bash
git status
git add .
git commit -m "Day 4: Learn JavaScript fundamentals"
git push
```

## 11. Learning outcome

By completing Day 4, I learned JavaScript variables, data types, operators, conditional statements, functions and basic console debugging.

I also practiced writing JavaScript programs and understood how JavaScript will be used to add functionality to LoginLab.

**Status: Day 4 Completed.**