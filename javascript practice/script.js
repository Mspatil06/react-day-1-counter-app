// console.log("hello world!") 

//Operators in js
// Used to perform some operation on data

// Arthimetic Operators

// let a=10;
// let b=2;

// console.log("a+b =",a+b)
// console.log("a-b =",a-b)
// console.log("a*b =",a*b)
// console.log("a/b =",a/b)
// console.log("a%b =",a%b)
// console.log("a**b =",a**b)


//Unary Operator

// let a=10;
// let b=2;

// console.log("a =",a ,"& b =",b);

// console.log("++a", --a);
// console.log("a =",a)

//Assignment operator

// let a=10;
// let b=2;

// a/=4;
// console.log("a=",a);

//Comprasion Operator

// let a=10;
// let b="2";

// console.log("10>2",a>b)

//Logical Operators

// Logical AND

// let a=10;
// let b=2;

// let cond1 =a<b;
// let cond2 =a===10;
// console.log("cond1 && cond2", cond1 && cond2)

//Logical OR

// let a=10;
// let b=2;

// let cond1 =a<b;
// let cond2 =a===1;
// console.log("cond1 || cond2", cond1 || cond2)

//Logical NOT

// let a=10;
// let b=2;

// console.log("!(a<b) =", !(a<b))

//Conditional statements
// To implement some condition in the code 

// let age=14;

// if (age >=18){
//     console.log("you can vote")
// }

// if (age <18){
//     console.log("you cannot vote")
// }

// false     


// let mode="light";
// let color;

// if (mode === "dark"){
//     color = "black";
// }
// else{
//     color ="white";
// }

// console.log(color);



// //vote eligible
// let age =24;

// if (age>=18){
//     console.log("Vote")
// }else{
//     console.log( "No Vote")
// }

// //odd or even
// let num=10;

// if(num%2===0){
//     console.log("even")
// }else{
//     console.log("odd")
// }

// else-if statement

let mode = "red"
let color;

if (mode === "dark") {
    color = "black"
} else if (mode === "blue") {
    color = "blue"
} else if (mode === "pink") {
    color = "pink"
} else {
    color = "white"
}

console.log(color)

//Ternary Operator

let age = 14;

let result = age >= 18 ? "adult" : "not adult";

console.log(result)


let num = prompt("Enter a number")

if (num % 5 === 0) {
    console.log(num, "num is multiple of 5")
} else {
    console.log(num, "num is not multiple of 5")
}


let marks = 91;
let grade;

if (marks >= 90 && marks <= 100) {
    grade = "A"
} else if (marks >= 70 && marks <= 89) {
    grade = "B"
} else if (marks >= 60 && marks <= 69) {
    grade = "C"
} else if (marks >= 50 && marks <= 59) {
    grade = "D"
} else if (marks >= 0 && marks <= 49) {
    grade = "F"
}

console.log("According to your marks the grade is:", grade)


//Loops
// To execute the code again and again

//for loop
for (let count = 1; count <= 100; count++) {
    console.log("Arjun")
}

console.log("loop has ended")

//  

console.log("FOR LOOP")
for (let i = 0; i < 5; i++) {
 console.log(i)
}
let sum = 0
for (let i = 1; i <= 5; i++) {
 sum += i
}


console.log(sum)
console.log("WHILE LOOP");
let i = 0
while (i < 5) {
 console.log(i)
 i++
}
let count = 5
while (count > 0) {
 console.log(count)
 count--
}


console.log("DO WHILE LOOP")
let j = 0
do {
 console.log(j)
 j++
} while (j < 5)
let x = 10
do {
 console.log(x)
 x++
} while (x < 5)



console.log("FOR IN LOOP")
const person = { name: "John", age: 25 }
for (let key in person) {
 console.log(key, person[key])
}
const car = { brand: "Toyota", year: 2022 }
for (let key in car) {
 console.log(key, car[key])
}

console.log("FOR OF LOOP")
const numbers = [10, 20, 30]
for (let value of numbers) {
 console.log(value)
}
const text = "JS"
for (let char of text) {
 console.log(char)
}

 




 



























