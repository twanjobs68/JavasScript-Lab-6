
//Lab 6 -  Task 1
// Faulty Code Snippet: Debug and fix the errors
// function greetUser(name) {
//     console.log("Hello, " + Name); // Error: 'Name' should be 'name'
// }
 
// function divideNumbers(a, b) {
//     // Incorrect conditional: using assignment instead of comparison
//     if (b = 0) {  
//         return "Cannot divide by zero";
//     }
//     return a / b;
// }
 
// greetUser("Alice");
// console.log("Division result: " + divideNumbers(10, 0));

//Corrected Task 1 Code Snippet:
//Faulty Code Snippet: Debug and fix the errors
function greetUser(name) {
    console.log("Hello, " + name); // Error: 'Name' should be 'name'
}
 
function divideNumbers(a, b) {
    // Incorrect conditional: using assignment instead of comparison
    if (b === 0) {  
        return "Cannot divide by zero";
    }
    return a / b;
}
 
greetUser("Alice");
console.log("Division result: " + divideNumbers(10, 0));

