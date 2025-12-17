
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Unknown day");
}
function greet(name) {
    return "Hello, " + name;
}
let message = greet("User");
console.log(message);
let sayHi = function () {
    console.log("Hi");
};
sayHi();
let add = (a, b) => a + b;
console.log(add(2, 3));
let square = x => x * x;
console.log(square(4));
let age = 18;
let access = age >= 18 ? "Allowed" : "Denied";
console.log(access);
let username = "" || "Guest";
console.log(username);
let isLoggedIn = "Welcome";
console.log(isLoggedIn);
let x = 5;
console.log(x);
function testDebug() {
    let y = 10;
    debugger;
    return y;
}
testDebug();{
// let user = {
//     name: "John",
//     age: 20,
//     isAdmin: false
// };
// console.log(user.name);
// console.log(user.age);
// user.city = "Tbilisi";
// delete user.isAdmin;
// for (let key in user) {
//     console.log(key + ": " + user[key]);
// }
// let userName = 'John';
// function showMessage() {
//     let message = 'Hello, ' + userName;
//     alert(message);
// }
/*showMessage();*/
// let userName;
//     userName = "Bob";
//     let message = 'Hello, ' + userName;
//     alert(message);
// }
// alert( userName );
// showMessage();
// alert( userName );
// function showMessage() {
//     alert( 'Hello everyone!' );
}
// function showMessage() {
//     alert( 'Hello everyone!' );
// }
// showMessage();
// showMessage
// function showMessage() {
//     let message = "Hello, I'm JavaScript!";
//     alert( message );
// }
// showMessage();
// alert( message );
// let func = function(arg1, arg2, ..., argN) {
//     return expression;
// };
// let age = prompt("What is your age?", 18);
//
// let welcome = (age < 18) ?
//     () => alert('Hello!') :
//     () => alert("Greetings!");
//
// welcome();
// let sum = (a, b) => {
//     return a + b;
// };
// alert( sum(1, 2) );
let userName = prompt("Your name?", "Alice");
let isTeaWanted = confirm("Do you want some tea?");

alert( "Visitor: " + userName );
alert( "Tea wanted: " + isTeaWanted );
// function hello(name) {
//     let phrase = `Hello, ${name}!`;
//
//     debugger;  // <-- the debugger stops here
//
//     say(phrase);
// }
// if (
//     id === 123 &&
//     moonPhase === 'Waning Gibbous' &&
//     zodiacSign === 'Libra'
// ) {
//     letTheSorceryBegin();
// }
// function pow(x, n) {
//     if (n < 0) {
//         alert("Negative 'n' not supported");
//         return;
//     }
//
//     let result = 1;
//
//     for (let i = 0; i < n; i++) {
//         result *= x;
//     }
//
//     return result;
// }
// function showPrimes(n) {
//
//     for (let i = 2; i < n; i++) {
//         if (!isPrime(i)) continue;
//
//         alert(i);
//     }
// }
//
// function isPrime(n) {
//     for (let i = 2; i < n; i++) {
//         if (n % i == 0) return false;
//     }
//
//     return true;
// }
// for(let i = 0; i < 10; i++) {
//     let drop = getWhiskey();
//     smell(drop);
//     add(drop, glass);
// }
//
// // here we add juice
// for(let t = 0; t < 3; t++) {
//     let tomato = getTomato();
//     examine(tomato);
//     let juice = press(tomato);
//     add(juice, glass);
// }
// addWhiskey(glass);
// addJuice(glass);
//
// function addWhiskey(container) {
//     for(let i = 0; i < 10; i++) {
//         let drop = getWhiskey();
//         //...
//     }
// }
//
// function addJuice(container) {
//     for(let t = 0; t < 3; t++) {
//         let tomato = getTomato();
//         //...
//     }
// }
// let user = {
//     name: "John",
//     age: 30
// };
// let user = {
//     name: "John",
//     age: 30,
//     "likes birds": true
// };
// let user = {
//     name: "John",
//     age: 30
// };
//
// let key = "name";
// alert( user.key )
function makeUser(name, age) {
    return {
        name: name,
        age: age,
    };
}

let user = makeUser("John", 30);
alert(user.name);