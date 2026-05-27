//conditional Statements
//if statemet
//if...else statement
//if...else if...else statemenet
//switch statement

//if statemet---> it runs a block of code only if the condition is true
function checkeligibility(age){
if (age>=18){
    console.log("You are an adult")
}
}
let age=19
checkeligibility(age)

//if...else statement--> Runs if one block is true and another one is false
let login=9
if (login>8.55){
    console.log("You are on time")
}
 else {
     console.log("You are too late")
}

//if...else if...else statemenet-->used when u have multiple conditions
let marks=78
if (marks >= 90){
    console.log("Grade A")
}
else if(marks >= 75){
    console.log("Grade B" )
}
else if(marks >= 50){
    console.log("Grade C")
}
else {
    console.log("Fail")
}

//Switch statement--> useful when u have one value to compare against many options
let day="Wednesday"
switch (day){
    case "Monday":
    console.log("starting of the week")
    break ; 
    case "Wednesday":
    console.log("its a midweek")
    break;
    case "saturday":
    console.log("its a weekend")    
    break;
    default :
    console.log("random day")
}

//Truthy values-->A truthy value is any value that is true when evaluated in a Boolean context

//   common truthy values:
//1. Any non-empty string --> "hello","0"
//2. Any number except 0--> 1, -5,3.1
//3. true
//4. Any object or array--> {},[]
//Date objects,functions etc

// falsy values-->A falsy value is any value that is false when evaluated in a Boolean context
//There are only 6 falsy values in javascript

//     falsy value         Description
//     false               Boolean false
//     0                   number zero
//     ""                  empty String
//     null                no value 
//     undefined           variable not assigned
//     Nan                 Not a Number

let value = NaN
if (value){
    console.log("Truthy value")
    } 
    else{
        console.log("falsy value")
}


//loops-->loopa are used to execute a piece of code again and again

//for loop --> Used when u know how many times u want to repeat somthing
//syntax for (condition): condition: increment;

for(let i=1; i<=5; i++)
    console.log(i)

//while loop --> Used when u don't know how many times u want to run the loop will run ,
               //  it runs untilthe condition becomes false
 
let i=0
while(i<3){
    console.log("count",i)
   i++
}
//do...while loop--> similar to while but it runs the code atleast once, even if the condition is false
 
let j=1
do{
    console.log("hello",j)
   j++
}while (j<=3)

//

//for...of loop-->used to loop through arrays, strings or others iterables

let colors=["red","grren","blue"]
for(let color of colors){
console.log(color)
}

//for...in loop-->used to loop through object properties

let person={name:"Mallikarjun", age:23, city:"Bidar"}
for (let key in person){
    console.log(key ,":", person[key])
}


//Break and Continue
// Break--> stops the loop immediately
// Continue--> skips the current iteration

for (let i=1; i<=5; i++){
    if(i===3){
        continue;
    }
      if(i===5){
        break;
    }
    console.log(i)
}





