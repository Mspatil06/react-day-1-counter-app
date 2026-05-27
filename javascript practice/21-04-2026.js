//javascript 
console.log("Hello Arjun");

// Variables and datatypes

//Variables

//Variables are containers for data
// let fullname="Mallikarjun Patil";
// let age= 24 ;
// let isFollow=true;
// console.log(fullname );
// console.log(age);
// console.log(isFollow);

//keywords
// var,let & const 

//var - variable can be redeclared & updated. A global scope variable
//let - variable cannot be redeclared & but can be updated. A block scope variable
//const - variable cannot be redeclared or updated. A block scope variable

//Datatypes
//primitive datatypes
//Number, string, Boolean, Undefined, Null, BigInt,Symbol

//Non-primitive datatypes
// Objects(Array,functions)

let price=101.56
let x;
let y= null;

let p=BigInt("123")
let q=Symbol("123")

//Objects
// const student={
//     name:"Arjun",
//     age:24,
//     Marks:80,
//     isPass:true,
// }
// student.name="Mallikarjun"
// console.log(student)


const Product={
    Name:"Parker",
    price:270,
    rating:3.8,
    color:"Black",
    isOffer:true,
    }
console.log(Product)

const Profile={
    Username:"Mspatil06",
    followers:400,
    isFollow:true,
    isFollwbck:true,

}
console.log( Profile)

//Operators and conditional statements

//Operators
//Used to Perform some operation on data

//Arithmatic Operators
// let a=6
// let b=4
// console.log("a+b =", a+b)
// console.log("a-b =",a-b)
// console.log("a*b =",a*b)
// console.log("a/b =",a/b)
// console.log("a%b =",a%b)
// console.log("a**b =",a**b)

//Unary Operator
// let a=6
// let b=4
// console.log("a=",a, "& b=",b)

// console.log(a++)
// console.log(a)

//Assignment Operators
// let a=6
// let b=4

// a*=5
// console.log(a)

//Comparision Operators
// let a=6
// let b="6"

// console.log("a!==b",a!==b)

//Logical Operators
// Logical AND &&

let a=6
let b=5

console.log("a<b=",!(a<b) )

//Conditional Statements

// if  Statement

// let age =14;
// if(age>18){
//     console.log("You can vote")
// }

// if (age<18){
//  console.log("You cannot vote")
// }

// let mode="dark"
// let color

// if(mode==="dark"){
//     color="black"
// }

// if(mode==="light"){
//     color="white"
// }

// console.log(color)

// if-else Statement

// let mode="bright"
// let color

// if(mode==="dark"){
//     color="black"
// }

// else{
//     color="white"
// }

// console.log(color)

//else-if statement

let mode="bright"
let color

if(mode==="dark"){
    color="black"
}else if(mode==="blue"){
    color="blue"
}else if(mode==="grey"){
    color="grey"
}
else{
 color="white"
}

console.log(color)

// Ternary Operator
//condition ? true output:false output

let age=24

let result=age>=18?"true":"false"
console.log(result)

let input=prompt("Enter a number")
if(input%5===0){
console.log("Multiple of 5")
}else{
console.log("Not a Multiple of 5")
}

let score=78
let grade
if(score>=90 && score<=100 ){
   grade="A"
}else if(score>=70 && score<=89 ){
   grade="B"
}else if(score>=60 && score<=69 ){
   grade="C"
}else if(score>=50 && score<=59 ){
   grade="D"
}else if(score>=50 && score<=59 ){
   grade="F"
}

console.log("According to your score your grade is:", grade)

//Loops and Strings
//Loops
// To execute a piece of code again and again

//for loop
for(i=1;i<=5;i++){
console.log("Arjun")
}
    



 
