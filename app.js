// Question 01

// let a = 10;

// ++a;
// document.writeln("The value of ++a is:" + a + "<br>");
// document.writeln("now the value of a is:" + a + "<br>" + "<br>");

// document.writeln("The value of a++ is:" + a + "<br>");
// a++;
// document.writeln("now the value of a is:" + a + "<br>");

// document.writeln("The value of --a is:" + a + "<br>" + "<br>");

// --a;
// document.writeln("The value of --a is:" + a + "<br>");
// document.writeln("now the value of a is:" + a + "<br>" + "<br>");

// document.writeln("The value of a-- is:" + a + "<br>");
// a--;
// document.writeln("now the value of a is:" + a + "<br>");

// Question 02

// let a = 2;
// let b = 1;

// let result = --a - --b + ++b + b--;
// document.writeln("a is " + a + "<br>")
// document.writeln("b is " + b + "<br>")

// document.writeln("result is " + result);

// Question 03

// let user = prompt("Enter Your name");

// document.writeln("Hello " + user)

// Question 04

// let userNumber = Number(prompt("Enter a number"));

// for (let i = 1; i <= 10; i++) {
//     if (!userNumber) {
//         document.writeln(`5 X ${i} = ${5 * i} <br>`)
//     } else {
//         document.writeln(`${userNumber} X ${i} = ${userNumber * i} <br>`)
//     }
// }

// Question 05

let subject1 = prompt("Enter first subject");
let subject2 = prompt("Enter second subject");
let subject3 = prompt("Enter third subject");

let totalMarks = 100;

let marks1 = Number(prompt("Enter marks for " + subject1));
let marks2 = Number(prompt("Enter marks for " + subject2));
let marks3 = Number(prompt("Enter marks for " + subject3));

let obtainedMarks = marks1 + marks2 + marks3;
let total = totalMarks + totalMarks + totalMarks;
let percentage = (obtainedMarks / total) * 100;

document.write(subject1 + " " + totalMarks + " " + marks1 + "<br>");
document.write(subject2 + " " + totalMarks + " " + marks2 + "<br>");
document.write(subject3 + " " + totalMarks + " " + marks3 + "<br><br>");

document.write("Total Marks: " + total + "<br>");
document.write("Obtained Marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%");