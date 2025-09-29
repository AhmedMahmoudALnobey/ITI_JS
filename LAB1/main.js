//first task
// alert("Welcome to my site");
// var name = prompt("What is your name?");
// alert("Hello " + name + "!");
// document.write("Hello " + name + "!");

//second task
// function t2() {
//     var firstNumber = parseFloat(prompt("Enter the first number:"));
//     var secondNumber = parseFloat(prompt("Enter the second number:"));
//     var result = firstNumber + secondNumber;
//     console.log("The sum is:", result);
// }
 

//third task
// function checkTemperature(temp) {
//     var message = (temp >= 30) ? "HOT" : "Cold";
//     console.log(message);
// }
// checkTemperature(32); 
// checkTemperature(25);

//fourth task
// function ck(faculty) {
//     switch (faculty) {
//         case 'FCI':
//             console.log("You eligible to Programming tracks");
//             break;
//         case 'Engineering':
//             console.log("You eligible to Network and Embedded tracks");
//             break;
//         case 'Commerce':
//             console.log("You eligible to ERP and Social media tracks");
//             break;
//         default:
//             console.log("You eligible to SW fundamentals track");
//             break;
//     }
// }
// ck('FCI');
// ck('Engineering');
// ck('Engineeringjjk');

// //fifth task
// "use strict";
// function foo() {
//     var x;
//     x = 5;
//     y = 6;    
//     return x + y;
// }
// console.log(foo());
// ////////////////////////////////////////////////////////////
// var y;	
// y=10; 
// x = 5; 
// console.log(x); 
// console.log(y); 
// var x; 
// //////////////////////////////////////////////////////////////
// function test(){
// 	for (let i = 0; i < 10; i++) {
//   		alert(i);
// 		alert(x);
// 		let x=10;
// 	}
// console.log(i);
// }
// test()

//bouns task
function getd() {
    let name;
    while (true) {
        name = prompt("Enter your name:");
        if (typeof name === 'string' && name.length > 0)
            break;
        alert("Please enter a valid name.");
    }

    let birthYear;
    while (true) {
        birthYear = parseInt(prompt("Enter your birth year:"));
        if (!isNaN(birthYear) && birthYear < 2010)
            break;
        alert("Please enter a valid birth year less than 2010.");
    }
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;
    console.log("Hello " + name + ", you are " + age + " years old.");
}

getd();
