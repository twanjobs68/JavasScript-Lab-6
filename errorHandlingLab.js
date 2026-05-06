
//Lab 6 Task 2 - Error Handling-SafeDivide Function

function safeDivide(a, b) {


    if (b === 0) {
        throw new Error("Error: Division by zero is not allowed.");
    }
      return a / b;
}
try {
    let result = safeDivide(10, 0);
    console.log("Result is: " + result);
} catch (error) {
    console.error("An unexpected error occurred:", error);
    
} 