
function biggernumber(a,b){
 if(a>b){
    console.log("a is big number")
}else{
    console.log("b is bigg number")
}
}
biggernumber(30,40)

function divisibleby(a){
    if( 15%3  &&  15%5){
        return " 15 is divisible by 3 and 5"
    }else {
        return " 15 is divisible by both"
        
}
}
console.log(divisibleby(15))

function multiplicationtable(num){
    for (let i=1;i<=10; i++)
    {
        console.log(num + "×"+ i + "=" + (num * i))
    }
}
multiplicationtable(5)








//function
function total(month,thismonth){
    console.log()
    let totalmonth=12
    console.log("this month is ",thismonth)
    console.log("next month is ",thismonth) 
}
total(12,"november")
total(12,"december")

//Bitwise Operator----->it works on binary numbers(0s and 1s)
//They perform operator bit by bit

//example
//the number 5 in binary is 0101
//the number 3 in binary is 0011

// operator   name        example            Description 
// &          And          a & b        Returns 1 only if both bits are 1
// .           .            OR          `a
// ^          XOR          a ^ b        if two bits are different -> result is 1 ||if two bits are same-> result is 0
// ~          NOT          ~a           inverts all bits example a=5 means a= -(a+1)=result
// <<        left shift    a << b       shifts bits to the left by b positions
// >>        right shift   a >> b       shifts bits to the right by b positions 

let a=5
let b=3

console.log( a & b)
console.log( a | b)
console.log( a ^ b)
console.log( ~a)
console.log( a << b)
console.log( a >> b)


//             // 64     32    16      8       4      2      1     0      0     0  
//             //                      0       1      0      1---->5
//             //                      0       0      1      1---->3      0      0

//          //                         0       0      0      0      0       1      0       1





for (i=1;i<=700;i++){
    console.log("Hello Good morning")
}
console.log("loop has ended")

// //Calculation of sum of 1 to 50 
// let sum=0
// for(let i=1;i<=50;i++){
//     console.log("sum =",sum)
//      sum+=i
// }
// console.log("loop has ended")


// let array =[1,2,3,4,5]
 
// for (let i of array){
//     console.log("i=",i)
// }

// datatypes priority
// Highest --> Lowest
// Number > string > Boolean > Object > Null > Undefined

// which datatype converts to which
//datatype from             Converts to        example                output
    // String                   Number             "5"- 1               4
    // Number                   String              5 + 1              "51"
    // Boolean                  Number              true + 1            2
    // Boolean                  String       "value is" + true       "value is true "
    // Object                   Number           Number([10])             10
    // Object                  String             [10] + ""             "10" 
    // Null                     Number            null + 5               5
    // Null                     Number            null + ""            "null"
    // undefined                Number           undefined + 5          Nan
    // undefined                Number           undefined + ""       "undefined"

// Types of function expressions
// 1. Anonymous Function Expression
// 2. Named     Function Expression
// 3. Arrow     Function Expression

// // 1. Anonymous Function Experssion --> A function without a name stored inside a variable
     
// // Why used--> Useful when u want a function only once.
// //            Helpfull in callbacks (setTimeout,event listeners) 

// // Syntax
// //                   let variableName = function(parameters){
// //                                //code
// //                    }

// //Example
// let note=function(){
//    return "You have to attend at sharp 9am"
// }
// console.log(note())

// // 2. Named Function Expression--> A function with a name stored inside a variable

// // Why used--> Better Debugging (error messages show the function name)
// //             you can call the function itself inside it (useful for recursion)


// // Syntax
// //                   let variableName = function functionname(parameters){
// //                                //code
// //                    }

// //Example
// let demand=function hello(){
//    return "You must have to attend at sharp 9am"
// }
// console.log(demand())

// //3. Arrow Function Expression(ES6)-->A shorter and cleaner way to write functions using =>

// // Why used--> less code,more readable.
// //            Mostly used for array operations and short callbacks.
// //            does NOT have its own this (important in obects & classes).

// // Syntax
// //                   let variableName = (parameters) =>{
// //                                //code
// //                    }

// //Example
// let rule= () =>{
//    return "You should have to attend at sharp 9am"
// }
// console.log(rule())

// // practise
// let add=function(a,b){
//     return a+b
// }
// console.log(add("Good","morning"))



// let sub=function morning(){
//     return "Nice to meet you"
// }
// console.log(sub())

// // function
//  function functionname(A,B){
//     console.log(A*B)
// }
// functionname("Hello","Goodmorning")

// function addition(x,y){
//     console.log(x+y)
// }
// addition(7,8)

// function multilpy(c,d){
//     console.log(c*d)
// }
// multilpy(5,6)

// // 1.initialization
// //Giving a variable its first value at the time of declaration.

// // let x= 10
// // var y= 20
// // const z= 30

// // Here x,y,z are initialized

// // 2. Reassignment 
// // changing the value of a variable after it is aldeready declared.

// // let a=5  // initialization
// // b=10     // Reassignment

// // var b=15 // initialization
// // b=25     // Reassignment

// // let---> Reassignment allowed
// // var---> Reassignment allowed
// // const---> Reassignment NOT allowed

// // 3. Redeclare 
// // Declaring a varaiable again with the same name

// var x = 10
// var x =20  // Redeclaration allowed with var


// // let---> Redeclaration allowed
// // var---> Redeclaration NOT allowed
// // const---> Redeclaration NOT allowed


// //Function Hosting
// function name(a,b){
//    console.log(a/b)
// }
// name(20,5)

// //scope--> from where u can access (use) a variable
// // 1.Global Scope
// // 2.Function scope
// // 3.Block scope
// // 4.Lexical Scope(Nested Scope)

// // 1.Global Scope
// // A variable declared outside any function or block-->can be used anywhere

// // Example
// let Name ="Mallikarjun"

// function showName(){
//     console.log(Name)
// }
// showName()
// console.log(Name)

// // 2.Function scope
// // A variable declared inside a function can be used only inside that function.

// function test(){
//  let x=10
//  console.log(x)
// }
// test()

// // 3.Block scope
// // variable declared with let and const inside{} work only inside that block.

// {
//     let g=10
//     const h=20
//     console.log(g,h)

//  console.log(g)
//  console.log(h)
// }

// // 4.Lexical Scope(Nested Scope)
// //Inner function can access variables of outer function.

// function outer(){
//     let msg ="Good morning"

//     function inner(){
//         console.log(msg)
//     }
//     inner()
// }
// outer()

// //Hoisting
// // Accessing of memory values even before its code execution


// //Hoisting with function declaration
// // ---- function declarations are fully hoisted
// // ---- you can call the function before writing it

// //example
// greet()
// function greet(){
//     console.log("Hello iam function declaration")
// }

// //Hoisting with Arrays
// // Arrays created with let and const are Not hoisted
// // if you try to use them before declaration--> Reference error

// //example
// let numbers=[20,40,60]
// console.log(numbers)

// // console.log(numbers)
// // let numbers=[20,40,60] ---> not works bcz let and const are in Temporal dead zone until declared

// //Hoisting with Objects
// //Object behave exactly like arrays because object creation is also a variable assignment

// const person={
//     name:"Mallikarjun",city:"Hyderbad"
// }
// console.log(person)


function first(p,q,r){
    console.log(p,q,r)
    var x=50
}

// first(10,20,30)

function countdown(number){
    if(number === 0){
    console.log("Done!")
    return      
}
console.log(number)

countdown(number-1)
}
countdown(10)
    
function reverse(m){
if (m===0){
    console.log("correct")
    return
}
console.log(m)

reverse(m-1)
}
reverse(5)

function factorial(n){
    if(n==0){
        return 1
    }
    else{
        return n*factorial(n-1)
    }
}
console.log(factorial(5))

function power(a,b){
    if(b===0){
        return 1
    }else{
        return a*power(a,b)
    }
    
}
console.log(2,4)
   
//Random Number Function
let min =1
let max =100
function getrandomnumber(){
    let number= Math.floor(Math.random()*(max-min+1))+min
    return number
}

let re = getrandomnumber()
console.log("Random Number:", re)

//Higher Order Function

function greet(name){
    return "Hello " + name
}
function printmessage(func,value){
    console.log(func (value))
}
printmessage(greet, "Mallikarjun")


function whatsapp( name){
    return "hello " + name
}
    function message(hey,print){
        console.log(hey (print))
    }
message(whatsapp,"Arjun")

function greeting(callback){
    console.log("hello")
    callback()
}
function gesture(){
    console.log("welcome all")
}
greeting( gesture)

// // function currying
// function sum(a,b,c){
//     return a+b+c
// }
// console.log(1+2+3)

// //curried function 
// function ad(a){
//     return function (b){
//     return function (c){
//     return a+b+c 
    
// }
// }
// }
// console.log(ad(2)(3)(4))

// const add = a => b => c=> a+b+c
// console.log(ad(20)(30)(40))

// // IIFE
// (function (){
//     console.log(" Hello iam IIFE")
// }
// )()


// console.log(this)

// function hello(){
//     console.log(this)
// }
// hello()

// let ar=()  =>{
//    console.log(this)
// }
// ar()

// let obj ={
//      name:"Mallikarjun" , 
//      hello(){
//      console.log(this)
//      },
//      hello1:()=>{
//     console.log(this)
//      }

// }
// obj.hello()
// obj.hello1()

// //change of this reference
// //call , apply and bind 

// //call
// function hello(a,b){
//     console.log(this)
//      console.log(a,b)
// }
// hello.call(obj,10,20)  

// // apply
 
// hello.apply(obj,[10,20]) 


// //bind

// hello.bind(obj,10,20)()

// //Arrow Functions don not have their own this,so call(),apply() and bind() do not change this for arroe functions
// // Arrow Function with call()

// const person ={
//     name:"Arjun"
// }

// const showname = () =>{
//     console.log(this)
// }
// showname.call(person)

// Arrow Function with apply()

const pers ={
    name:"Mallikarjun"
}

const showdetails = () =>{
    console.log(this)
}
showdetails.apply(pers)

// Arrow Function with bind()

const per ={
    name:"Patil"
}

const printname = () =>{
    console.log(this)
}
const newfunc =printname.bind(per)
newfunc()

//1.call()
// Calls a function immediately and allows you to set this and pass arguments one by one.

// Advantages of call()
// 1.	Calls the function immediately
// 	2.	Sets this manually
// 	3.	Good when you know the exact number of arguments
// 	4.	Useful for method borrowing
 //example:- person.print.call(person2)

// Disadvantages of call()
// 1. Cannot reuse the function with the same this later
// 2. Need to pass arguments individually
// 3. Not useful with arrow functions (ignored)

//2.apply()
// Calls a function immediately, allows you to set this, but arguments are passed as an array.

//  Advantages of apply()
// 	1.	Calls the function immediately
// 	2.	Useful when arguments are already in an array
//  example Math.max.apply(null,[10,20,30])
//3. Smart for functions needing multiple arguments
// 4. Same benefits as call() but easier for arrays

// Disadvantages of apply()
// 1. Like call(), it cannot reuse the same binding
// 2. Arguments must be in an array form every time
// 3. Doesn’t work with arrow functions(this ignored)

// bind()
// Returns a new function with fixed this.
// Does NOT call immediately.

//  Advantages of bind()
// 	1.	Creates a new function with permanent this
// 	2.	Very powerful for:
// 	•	event handlers
// 	•	callbacks
// 	•	OOP classes
// 	3.	Can be reused multiple times
// 	4.	Does not execute the function immediately
 
// Disadvantages of bind()
// 1. Creates a new function (slightly more memory)
// 2. More code compared to call/apply
// 3. Harder to debug if too many bind() are chained
// 4. Does not work with arrow functions (ignored)

// //
// const company ={
//     companyname:"TechCorp",

//     department:{
//         departmentname: "Engineering",
//         employees: 50,
//         showdepartmentinfo: ()=> {
//             console.log(this)

//             console.log("Department Name:", this.department)
//             console.log("Number of Employees", this.employees)
//         }
//     }
// }
// company.department.showdepartmentinfo()

var arr=[1,2,3,4]
console.log(arr)

//push
function hello(){
arr.push(5)
}
hello()
console.log(arr)
arr.push(6)
console.log(arr)
arr.push(7)
console.log(arr)

//unshift
let numb =[5,6,7,8]
numb.unshift(4)
console.log(numb)

//splice adding elements
let number=[10,20,40,50]
number.splice(2,0,30)
console.log(number)

//removing elements using splice
let animal=["lion","Tiger","elephant","horse"]
animal.splice(1,1)
console.log(animal)

//replace elements using splice
let objects=["table","chair","bed"]
objects.splice(0,1,"diningtable")
console.log(objects)

//using splice to insert at beginning
let data=[20,30,40]
data.splice(0,0,10)
console.log(data)

//using splice to insert at end
let num=[2,3,4]
num.splice(num.length,0,5)
console.log(num)

//delete all elements from a specific index
let nums=[5,10,15,20,30,40]
nums.splice(3)
console.log(nums)

//pop
let nu=[10,20,30,40,50]
nu.pop()
console.log(nu)

//store the removed value
let fruits=["apple","banana","mango"]
let removedItem=fruits.pop()
console.log("updated array:",fruits)
console.log("Removed item:",removedItem)

//pop on an array with one element
let array=["goodmorning"]
let removed=array.pop()
console.log(array)
console.log("Removed:",removed)

//pop inside a function
function removelast(a){
    return a.pop()
}
let res =removelast([9,8,7,6])
console.log(res)

//shift
let nos=[10,20,30]
nos.shift()
console.log(nos)

//indexOf value is used to find the index of particular element in a array
//if the value is not present then it will return -1

//includes -->true/false

let no=[1,2,3,4,5]
console.log(no)
console.log(no[3])
console.log(no.indexOf(3))
console.log(no)
console.log(no[4])
console.log(no.includes(7))

// lastindexOf-->
// It is used to find the last(final) position of a character,word or element 

let text= "hello all of you"
let result =text.lastIndexOf("you")
console.log(result)


let numbers=[10,20,30,40,50,30,60,70,80]
let out=numbers.lastIndexOf(30)
console.log(out)

let x=[1,2,3,4,5]
console.log(x)
console.log(x.length)

//splice
//a.splice(0,a.length)
console.log(x)
//making array length to 0

console.log(x.length)
x.length=0
console.log(x.length)
//Assign empty array
let animals=[]//cat,dog,cow,goat
console.log(animals)

//combining two arrays

//concat
let A=[1,2,3,4,5]
let B=["A","B","C","D","E"]
console.log(A,B)
let C=A.concat(B)
console.log(C)

//spread
let d=[...A,...B]
console.log(d)


//combine two arrays
let arr1=[1,2,3,4,5]
let arr2=[6,7,8,9,10]
let results=arr1.concat(arr2)
console.log(results)

//using push() with spread
let m=["a","b","c"]
let n=["d","e","f"]

m.push(...n)
console.log(m)

//using manual loop
let p=[1,2,3]
let q=[4,5,6]
let output=[]

for(let i=0; i<p.length;i++){
    output.push(p[i])
}
for(let i=0; i<q.length;i++){
    output.push(q[i])
}
console.log(output)
















