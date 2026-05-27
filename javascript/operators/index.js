//Operators
//Arthematic (+,-,/,%,++,--,**)


//Arthematic Operators
// Addition
 
var a=10
var b=2
console.log(a/b)
console.log(a%b)

//Increment
//pre increment
//post increment

console.log(a)
console.log(++a)
console.log(a++)
console.log(a)

//Decrement
//pre decrement
//post Decrement

console.log(a)
console.log(--a)
console.log(a--)
console.log(a)

var A=3
var B=2
console.log(A*B)  // * is used for multiplication //** is used for exponent

//Assignment Operator (=)
//+= -= *= /= ---------------> Short hand operators

var A=2
var B=3
console.log(B)
B+=A   //B=B+A
console.log(A)
console.log(B)


var s=4
var f=5
f*=s //f=f*s
console.log(s)
console.log(f)


//Comprasion Operators --> used to compare two values //result will be in boolean values (true/false)
 //< > <= >=   
 // == loose equality
// === strict equality
//  != loose inequality
// !== strict inequality
 var a=10
 var b=8
 var c=10
 console.log(a<b)
 console.log(a>b)
 console.log(a>=c)
 var d=10
 var e="10"
 console.log("loose equality",d==e)
 console.log("loose inequality",d!=e)
 console.log("strict equality",d===e)
 console.log("strict inequality",d!==e)

var age=15
console.log(age>18)

 //Logical Operators
//AND (&&) -----> if both conditions are true then the result will be true
//OR (||)-----> if any one of the one condition is true then the result will be true
//NOT (!)------> 

console.log((2<4) && (8>4))
console.log((2<4) || (2>4))
console.log(!(2<4))


//Bitwise


//ternary -----> //syntax:- condition ? true:false
 
let salary=10000
salary>=10000? console.log("Apply for creditcard") : console.log("Not eligible to apply for creditcard ")

//string

var first="Mallikarjun"
var last="Patil"
console.log(first+" "+last)

//Template literal
console.log(`My name is ${first} ${last} and iam working as asoftware engineer in NYB infotech`)

//typeof operator

let name ="Mallikarjun"
let dob =23
let ismale = true
let place = {city: "Bidar"}
let income
let nothing =null

console.log(typeof name)
console.log(typeof dob)
console.log(typeof ismale)
console.log(typeof place)
console.log(typeof income)
console.log(typeof nothing)


//Spread operator(...)---> it is used to expand or unpack elements form an array or object.
//array example

let numbers=[1,2,3]
let newNumbers =[...numbers, 4, 5]
console.log(newNumbers)

//object example
let employee={name:"Mallikarjun", role:"Software Engineer"}
let updatedemployee ={...employee, company:"NYB infotech"}
console.log(updatedemployee)

//Reset operator--> it is used to collect multiple values in a single array or parameter
//function using reset operator

function addNumbers(...numbers){
    console.log(numbers)
    let num=0
    for (let sum of numbers){
        num+=sum
}
console.log("Sum =",num)
}
addNumbers(10,20,30)
addNumbers(5,15)

//bitwise






