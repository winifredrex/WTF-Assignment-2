// ASSIGNMENT
// Read and Create any example program using these materials, to be presented in class on Monday and Tuesday. Submission closes on Monday morning at 10 a.m.
// Presentation starts: 10.30 to 2pm
// https://javascript.info/type-conversions
// https://javascript.info/function-basics
// https://javascript.info/logical-operators
// https://javascript.info/while-for
// https://javascript.info/array
// https://javascript.info/function-expressions
// https://javascript.info/array-methods
// https://javascript.info/keys-values-entries

/******************************************************************************************************* */
// Winifred Rex
// 1 Type-conversion

let Gate1 = prompt("Enter the string version of a number 457 (with quotes)");
let Get1Answer = '"457"' // a string inside a string

if (Gate1 == Get1Answer) {
  alert("YAYY!! You passed Gate 1 and can now go to Gate 2");


  let Gate2 = prompt("Convert true to a number to open the path");
  let Gate2Answer = Number(Gate2); // converts the input into a number

  if (Gate2Answer == 1) {
    alert("YAYY!! You passed Gate 2 and can now go to Gate 3");


    let Gate3 = prompt("Will the value '0' open the wall? Type true or false");
    let Gate3Answer = Boolean(0); // false
    console.log (Gate3Answer)

    if (Gate3 == Gate3Answer) {
      alert("YAYY!! You passed Gate 3 — you've mastered type conversion!");
    } else {
      console.log(" OPPPPSS!! You lost at Gate 3");
      console.log("The correct answer was:", Gate3Answer);
    }

  } else {
    console.log(" OPPPPSS!! You lost at Gate 2");
    console.log("The correct answer was:", 1);
  }

} else {
  console.log(" OPPPPSS!! You lost at Gate 1");
  console.log("The correct answer was:", Get1Answer);
}
/*************************************************************************************************************** */

/***************************************************************************************************************** */
// 2 Function basics

// function gate1() {
//   let answer = prompt("Gate 1: Type the string version of number 457 (with quotes)")
//   let correct = '"457"'   // The correct answer is the string with quotes
//   if (answer == correct) {
//     console.log("\nYou passed Gate 1")
//     return true
//   } else {
//     console.log("\nYou failed Gate 1. Correct answer was: " + correct)
//     return false
//   }
// }

// function gate2() {
//   let answer = prompt("Gate 2: Convert true to a number")
//   if (answer == "1") {
//     console.log("\nYou passed Gate 2")
//     return true
//   } else {
//     console.log("\nYou failed Gate 2. Correct answer was: 1")
//     return false
//   }
// }

// function gate3() {
//   let answer = prompt("Gate 3: Is the value '0' true or false?")
//   if (answer == "true") {
//     console.log("\nYou passed Gate 3")
//     return true
//   } else {
//     console.log("\nYou failed Gate 3. Correct answer was: true")
//     return false
//   }
// }

// // Run the gates in order
// if (gate1()) {
//   if (gate2()) {
//     if (gate3()) {
//       alert("You passed all the gates!")
//     }
//   }
// }

/****************************************************************************************************** */

/***************************************************************************************************** */
// // 3 Logical operators

// // level 1 AND
// let level1Input = prompt("Level 1: Guess a number BETWEEN 10 and 20 (inclusive):");
// let num1 = Number(level1Input);

// if (num1 >= 10 && num1 <= 20) {
//   alert("Level 1 passed! Now onto Level 2.");

//   // Level 2: OR
//   let level2Input = prompt("Level 2: Guess a number LESS than 5 OR GREATER than 50:");
//   let num2 = Number(level2Input);

//   if (num2 < 5 || num2 > 50) {
//     alert(" Level 2 passed! Now onto Level 3.");

//     // Level 3: NOT
//     let level3Input = prompt("Level 3: Guess a number that is NOT 15:");
//     let num3 = Number(level3Input);

//     if (num3 != 15) {
//       alert("Congratulations! You passed all levels!");
//     } else {
//       alert("Level 3 failed. You guessed 15, which is NOT allowed.");
//     }

//   } else {
//     alert("Level 2 failed. Your number was not less than 5 or greater than 50.");
//   }

// } else {
//   alert("Level 1 failed. Your number was not between 10 and 20.");
// }
// /***************************************************************************************************************** */

/****************************************************************************************************************** */
// 4 While-for loops

// const secretNumber = 7         
// let guess = -1                  
// let attempts = 0                

// while (guess != secretNumber && attempts < 3) {  // Loop while guess is wrong and attempts < 3
//   let input = prompt("Enter your guess (or type quit):")  // Ask for input

//   if (input == "quit") {        
//     console.log("\nGame exited.")
//     break
//   }

//   if (input == "") {            // If input is empty
//     console.log("\nPlease enter something.")
//     continue
//   }

//   guess = Number(input)         // Convert input to number
//   attempts = attempts + 1       // Increase attempt count

//   if (guess == secretNumber) {
//     console.log("\nCorrect! You guessed the number.")
//   } else if (guess > secretNumber) {
//     console.log("\nToo high.")
//   } else {
//     console.log("\nToo low.")
//   }
// }

// if (guess != secretNumber && attempts == 3) {
//   console.log("\nOut of attempts. The number was " + secretNumber + ".")
// }


/************************************************************************************************************* */

/********************************************************************************************************* */
// // 5 Arrays
// let colors = ["red", "blue", "green"];

// console.log("\n"+ colors[0]);  // prints "red"
// console.log(colors[1]);  // prints "blue"
// console.log(colors[2]);  // prints "green"
/*********************************************************************************************************** */

/*************************************************************************************************************** */
// 6 Function expression

// const guessEvenOdd = function(number, guess) {

//   // Assume guess is lowercase and correct
//   let actual;
//   if (number == 0 || number == 2 || number == 4 || number == 6 || number == 8 || number == 10) {
//     actual = "even";
//   } else {
//     actual = "odd";
//   }

//   if (guess == actual) {
//     console.log("\n"+ number + " is " + actual + ". Correct!");
//   } else {
//     console.log("\n"+ number + " is actually " + actual + ". Wrong!");
//   }
// };

// guessEvenOdd(7, "odd");    // Wrong, because 7 is not in list
// guessEvenOdd(10, "even");  // Works


/*********************************************************************************************************** */

/************************************************************************************************************ */
// 7. Array methods

// function animalAdventureGame() {
//   // Starts with some animals
//     let animals = ["cat", "dog", "rabbit"]; 
//     console.log("Start:");
//     for (let animal of animals) {
//     console.log("- " + animal);
//     }

//   // Add animals to the end and beginning
//     animals.push("elephant"); // add to end
//     animals.unshift("lion");// add to beginning

//     console.log("\nAfter push and unshift:");
//     for (let animal of animals) {
//     console.log("- " + animal);
//     }


//   // Remove animals from end and beginning
//   let removedEnd = animals.pop();   // removes elephant
//   let removedStart = animals.shift(); // removes lion
//   console.log("\nRemoved End:", removedEnd);
//   console.log("Removed Start:", removedStart);
//   console.log("After Pop and Shift:");
//   for (let a of animals) {
//     console.log("- " + a);
//     }


//   // Splice: remove 1 animal at index 1, add "tiger" and "bear"
//   animals.splice(1, 1, "tiger", "bear");
//   console.log("\nAfter splice:", animals);

//   // Slice: copy animals from index 1 to 3 (not including 3)
//   let someAnimals = animals.slice(1, 3);
//   console.log("\nSlice (copy part):", someAnimals);

//   // Concat: add another list of animals
//   let moreAnimals = ["monkey", "giraffe"];
//   let allAnimals = animals.concat(moreAnimals);
//   console.log("\nAfter concat:", allAnimals);

//   // indexOf and includes
//   console.log("\nIndex of 'tiger':", allAnimals.indexOf("tiger")); // position or -1
//   console.log("Includes 'dog'?", allAnimals.includes("dog")); // true or false

//   // find and filter (find first animal with name length > 4, filter all > 4)
//   let longAnimal = allAnimals.find(a => a.length > 4); // finds the first animal in allAnimals whose name has more than 4 letters, and stores it in longAnimal.
//   let longAnimals = allAnimals.filter(a => a.length > 4); // So this line stores all animals with name length > 4 into the array longAnimals.
//   console.log("\nFirst long name animal:", longAnimal);
//   console.log("All long name animals:", longAnimals);

//   // forEach: say hello to each animal
//   console.log("\n")
//   allAnimals.forEach(a => console.log("Hello, " + a + "!"));

//   //  map: create an array of name length for each animals
//   let nameLengths = allAnimals.map(a => a.length);
//   console.log("\nName lengths:", nameLengths);

//   // sort and reverse animals alphabetically
//   allAnimals.sort();
//   console.log("\nSorted animals:", allAnimals);
//   allAnimals.reverse();
//   console.log("Reversed animals:", allAnimals);

//   // split and join: play with animal names
//   let joinedNames = allAnimals.join(", ");
//   console.log("\nJoined names:", joinedNames);
//   let splitNames = joinedNames.split(", ");
//   console.log("Split names:", splitNames);

//   // reduce: total letters in all animal names
//   let totalLetters = allAnimals.reduce((sum, a) => sum + a.length, 0);
//   console.log("\nTotal letters in all names:", totalLetters);

//   // Array.isArray check
//   console.log("\nIs allAnimals an array?", Array.isArray(allAnimals));
//   console.log("Is 'cat' an array?", Array.isArray("cat"));
// }

// animalAdventureGame();

/***************************************************************************************************** */

/************************************************************************************************** */

// 8. Key, values, Objects


// let Data = {
//   name: "Alice",
//   age: 30,
//   city: "Wonderland"
// };

// // Function to get keys
// function keys(obj) {
//   return Object.keys(obj);
// }

// // Function to get values
// function values(obj) {
//   return Object.values(obj);
// }

// // Function to get entries
// function entries(obj) {
//   return Object.entries(obj);
// }
// console.log(keys(Data));      // ["name", "age", "city"]
// console.log(values(Data));    // ["Alice", 30, "Wonderland"]
// console.log(entries(Data));   // [["name", "Alice"], ["age", 30], ["city", "Wonderland"]]

// // Console output as plain arrays with keys, values and entries
// console.log("\n"+ "Keys:", keys(Data));
// console.log("Values:", values(Data));
// console.log("Entries:", entries(Data));

/****************************************************************************************************** */