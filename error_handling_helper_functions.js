// TODO: Create a function that validates user input

function validateInput() {
    if (input == "") {
        console.log("Invalid Input");
    } else {
        console.log("Welcome Back!");
        
    }
}
let input = prompt("Enter your username")
let result = (validateInput(input))
console.log(result);

// TODO: Create a function that demonstrates multiple error types
function errorCheck() {
    if (text == "") {
        console.log("Invalid Input");
    } 
    if (text == "@#$%" ) {
        console.log("Invalid characters");
    }
    if (text < 4) {
        console.log("Input must be longer than 3 characters");
    }
}

let text = prompt("Enter text")
let outcome = (errorCheck(text))
console.log(outcome);



// TODO: Create a collection of helper functions for string manipulation

const sentence = "hi, my name is imaan"

const caps = sentence.toUpperCase()
const corrected = sentence.replace("my, hi name imaan is")
console.log(caps);
console.log(corrected);





// TODO: Create helper functions for array operations

const fruits = ["apple", "banana", "blueberry", "cherry", "mango"]

fruits.push("lemon")
fruits.pop()
fruits.unshift("orange")
fruits.reverse()

console.log(fruits);

