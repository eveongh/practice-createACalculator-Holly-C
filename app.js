/* Instructions

Scenario: You are building a calculator for an online math game. The
calculator must include functionality to perform the following:

    ● Absolute Value Calculation: Given any number, return its absolute
    value.
    ● Power Calculation: Calculate and return the value of a base raised to
    a specific power.
    ● Square Root Finder: Calculate the square root of a number.
    ● Maximum and Minimum Finder: From a given set of numbers,
    determine the largest and smallest values.
    ● Random Number Generator: Generate a random integer within a
    specified range.
    ● Custom Rounding: Round a number to a specified number of decimal
    places. */

// Step-by-Step Tasks:

//TODO #1: Write a function for each operation listed above using the Math module.

    //TODO #1A: Absolute value calculation
    function absVal(num) {
        return Math.abs(num); //JS built in abs value method
    }

    //TODO #1B: Power calculation
    function powerCalc(num,power){
        return Math.pow(num,power); //JS built in power method
    }

    //TODO #1C: Square root finder
    function sqRoot(num) {
        return Math.sqrt(num); //JS built in sqrt method 
    }

    //TODO #1D: Max and min finder for a given set of numbers
    function findMaxandMin(numbers){
        console.log(`Set of numbers: ${numbers}`);
        return {
            min: Math.min(...numbers), //Spread operator '...' means open this 'box' and take everything out. The box in this case, would be the array. 
            max: Math.max(...numbers)
        };
    }

    //TODO #1E: Random number generator within a specified range 
    function randomNum(max,min) {
        return Math.floor(Math.random(min,max)*(max-min)+1);
    }

    //TODO #1F: Custom rounding - round a number to a specified decimal space
    function customRounding(num) {
        return Math.round(num); 
    }


//TODO #2: Test each function with sample inputs to ensure it works as intended.

console.log("Absolute value:",(-4)); //expected result:4
console.log("Power calculation:",(2,2)); //expected result: 4 
console.log("Square root:",sqRoot(16)); //expected result: 4
const numberList = [1,2,3]
console.log("Finding Max and Min:", findMaxandMin(numberList)); //expected result: max: 3, min:1
console.log("Random number:", randomNum(5,1)); //expected result: random number between 1 and 5
console.log("Custom rounding high:", customRounding(4.5)); //expected result:5
console.log("Custom rounding low:", customRounding(4.3)); //expected result:4

//TODO #3: Combine the individual functions into a single "calculator" program where the user can select an operation and input the required values.

//TODO #4: Test the calculator by performing the following:

    //TODO #4A: Find the absolute value of -45.67.

    //TODO #4B: Raise 5 to the power of 3.

    //TODO #4C: Calculate the square root of 144.

    //TODO #4D: Determine the largest and smallest values from [3, 78, -12, 0.5, 27].
    
    //TODO #4E: Generate a random number between 1 and 50.
    
    //TODO #4F: Round 23.67891 to 2 decimal places.