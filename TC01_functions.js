"use strict";
function displayMessage(message) {
    console.log(message);
}
displayMessage("Welcome Testing");
//return type of function
function add(a, b) {
    return a + b;
}
console.log(add(5, 2));
//real
function login(userName, password) {
    if (userName === "admin" && password === "1234") {
        return true;
    }
    return false;
}
console.log(login("admin", "12345"));
function greet(name, city) {
    console.log(name);
    console.log(city);
}
greet("testing");
greet("testing", "typescript");
function welcome(name = "Guest") {
    console.log("welcome " + name);
}
welcome();
welcome("vasu");
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(5, 2));
//conditional
let age = 17;
if (age >= 18) {
    console.log("Eligible for vote");
}
else {
    console.log("Not Eligible for vote");
}
let score = 85;
if (score >= 90) {
    console.log("Grade a+");
}
else if (score >= 75) {
    console.log("Grade a");
}
else if (score >= 60) {
    console.log("Grade b");
}
else {
    console.log("Grade c");
}
switch (score) {
    case 85:
        console.log("Grade a+");
        break;
    case 70:
        console.log("Grade a");
        break;
    default:
        console.log("default c");
        break;
}
for (let i = 0; i < 5; i++) {
    console.log(i);
}
let student = ["vasu", "testing", "demo"];
for (let i = 0; i < student.length; i++) {
    console.log(student[i]);
}
let count = 6;
while (count <= 5) {
    console.log("while " + count);
    count++;
}
let num = 6;
do {
    console.log("do while" + num);
    num++;
} while (num <= 5);
