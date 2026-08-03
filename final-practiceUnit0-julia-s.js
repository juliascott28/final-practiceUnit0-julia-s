// Pseudocode 
// 1. Upon opening the app, displays greeting to user
// 2. App asks interactive list of questions to determine user's daily plans
// 3. User answers and app loads output
// 4. App displays user's color of the day
// 5. User can approve color to finish or reject color to redo

// Values, Data Types, and Operations
//     Readline-sync for user interactive questions
const input = require('readline-sync');                                         //require readline-sync
let greeting = input.question("Please enter your name: ");                      //interactive question, implement readline-sync
console.log("Good morning, " + greeting);

// Control Structures and Logic
//    Boolean expressions for approval or rejection
let question1 = input.question("Do you have any plans for today? Y/N: ");
 if (question1 === "Y" || question1 === "y") {                                  //conditional statements (and for different cases)
    console.log("Let's start planning your day!");
 } else {
    console.log("Nice! A relaxing day off!\u{2728}");                           //strings with special/Unicode characters
 }

 // User would continue answering questions about their plans for the day...

 if (question1 === "Y" || question1 === "y" || question1 === "N" || question1 === "n") {
    console.log("We have one more question to ask to determine your color.");
 } 
 let question2 = input.question("Is it sunny or cloudy today? ");

 // After the last question is answered:

if (question1 === "Y" || question1 === "y" && question2 === "sunny")  {                //conditional statements
    console.log("I think I know which color you should wear");
    console.log("...");
 } else if (question1 === "Y" || question1 === "y" && question2 === "cloudy") {        
    console.log("That's all the questions we have today!");
    console.log("I think I know which color you should wear");
    console.log("...");
 } else if (question2 !== "sunny" || question2 !== "cloudy") {                         
  do {
   retryQuestion2 = input.question("Did you mean sunny or cloudy? ");
    if (retryQuestion2 !== "sunny" || retryQuestion2 !== "cloudy") {
    }
} while (!retryQuestion2 === "sunny" || !retryQuestion2 === "cloudy");
console.log("Alright, let me think...");
 }

// There would be a cute drumroll or suspense screen before revealing the color.
// let color = consolidated answers to questions and pick from below array.

// Building Arrays
//    Color library ["blue", "green", "red", ...]
// Using Arrays
//    Colors assigned in a multidimensional array. App must select a color from the array.
let colorLibrary = [["light blue", "green", "red", "yellow"], ["chartreuse", "perwinkle", "lavender"]];          //multidimensional array
if (question2 === "sunny") {
    console.log("You should wear a " + (colorLibrary[0][0]) + " shirt.");                                        //accessing data from arrays      
} else {(question2 === "cloudy" || retryQuestion2 === "cloudy" || retryQuestion2 === "sunny")
    console.log("You should wear a " + (colorLibrary[1][0]) + " shirt.");   
}                                     
// *Examples of a color it might return


// Stringing Characters Together
//    Use multiline strings \n
// App would ask user if the suggested color if they approve
let colorApproval = console.log("How do you like the color we chose?\nLet us know if we should try again!");    //template literals \n
    let colorResponse = input.question("'try again' or 'approve': ");
    if (colorResponse === "approve") {
        console.log("Have a great day! See you again tomorrow.")
        } else {
            console.log("Let's try again!"); // *Would loop back to beginning at question1
        }

// Working With Loops
//    Outputs user responses as a summary for their day
let day = "User entries today: ";
console.log(day);
let userSummary = { name: greeting, meeting: question1 };                           
for (let key in userSummary) {                                //for loop
     console.log(`${key}: ${userSummary[key]}`);
}






