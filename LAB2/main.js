// //task1
// const jsTips = [
//     "Al.",
//     "U",
// //     "Us",
// //     "Al",
// //     "Use",
// //     "jjj",
// //     "U",
// //     "Use",
// //     "Use",
// //     "Use "
// // ];
// // function task1() {
// //     var ri = Math.floor(Math.random() * jsTips.length);
// //     var rt = jsTips[ri];
// //     console.log("Tip of the day: " + rt);
// // }

// // //task2
// // function dat() {
// //     var date = new Date().toLocaleString();
// //     document.write(date);
// // };

// // //task3
// // var email = prompt("Please enter your email:");

// // function isValidEmail(email) {
// //     var atIndex = email.indexOf('@');
// //     return atIndex > 0 && atIndex < email.length - 1;
// // }

// // if (isValidEmail(email)) {
// //     console.log("Valid email address.");
// // } else {
// //     console.log("Invalid email address. Please make sure it contains '@' and it's not at the first or last position.");
// // }

// // //task4
// // var nameRegex = /^[A-Za-z]{3,}([ ][A-Za-z]{3,})*$/;
// // var emailRegex = /^[a-z]+@[a-z]+\.(com|net|edu|org)\.eg$/;
// // function getFullName() {
// //     const fullName = prompt("Please enter your full name:");
// //     if (nameRegex.test(fullName)) {
// //         return fullName;
// //     } else {
// //         alert("Invalid format");
// //         return getFullName();
// //     }
// // }
// // function getEmail() {
// //     var email = prompt("Please enter your email");
// //     if (emailRegex.test(email)) {
// //         return email;
// //     } else {
// //         alert("Invalid email format");
// //         return getEmail();
// //     }
// // }
// // const fullName = getFullName();
// // if (fullName !== null) {
// //     const email = getEmail();
// //     if (email !== null) 
// //         {
// //         console.log("Full Name: " + fullName);
// //         console.log("Email: " + email);
// //     }
// // }


// //task5
// const students = [
//     { Name: "As", Degree: 95 },
//     { Name: "df", Degree: 85 },
//     { Name: "yu", Degree: 55 },
//     { Name: "ik", Degree: 45 },
//     { Name: "pe", Degree: 75 }
// ];
// var ts = students.find(function(std) {
//     return std.Degree >= 90 && std.Degree <= 100;
// });
    
// console.log("Top Student: " + ts.Name);

// const failingStudents = students.filter(function(student) {
//     return student.Degree < 60;
// });
// let failingStudentNames = "";
// for (let i = 0; i < failingStudents.length; i++) {
//     failingStudentNames += failingStudents[i].Name;
//     if (i < failingStudents.length - 1) {
//         failingStudentNames += ", ";
//     }
// }
// console.log("Failing Students: " + failingStudentNames);

// students.push({ Name: "Frank", Degree: 65 });
// console.log("All Students:");
// for (let index in students) {
//     console.log(students[index]);
// }

// students.pop();
// console.log("All Students after removal:");
// for (let student of students) {
//     console.log(student);
// }

// students.sort(function(a, b) {
//     return a.Name.localeCompare(b.Name);
// });
// console.log("Sorted Students:");
// for (let student of students) {
//     console.log(student);
// }

// //bouns
// students.splice(2, 0, { Name: "Gy", Degree: 80 }, { Name: "Ha", Degree: 70 });
// console.log("Students after adding:");
// for (let student of students) {
//     console.log(student);
// }
// students.splice(4, 1);
// console.log("Students after removing one student after the third element:");
// for (let student of students) {
//     console.log(student);
// }