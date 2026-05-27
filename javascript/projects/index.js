//Simple calculator
let num1= 10
let num2= 5
let operator="+"

if (operator === '+'){
    console.log(num1 + num2)
}else if(operator === '-'){
    console.log(num1 - num2)
}else if (operator === '*'){
    console.log(num1 * num2)
}else if (operator === '/'){
    console.log(num1 / num2)
}else if(operator === '%'){
    console.log(num1 % num2)
}else {
    console.log("Invalid operator")
}

//Odd or even checker
let num=9
if (num % 2 === 0){
    console.log(num , "is even")
}else{
    console.log(num , " is odd")
}

//Age checker
let age=62
if(age<18){
    console.log("You are minor")
}else if(age>=18 && age<=60){
    console.log("You are Adult")
}else if(age>=60){
    console.log("You are Senior Citizen")
}

//Grade Calculator
let marks=40
if(marks>=90){
    console.log("Grade:A") 
}else if (marks>=70 && marks<=90){
    console.log("Grade:B")
}else if (marks>=50 && marks<=70){
    console.log("Grade:C")
}else{
    console.log("Fail")
}

//Simple Login system
let correctUser="admin"
let correctpassword="12345"

let NewUser="artte"
let Newpassword="12356"

if(correctUser===NewUser,correctpassword===Newpassword){
    console.log("Login Successful")
}else {
    console.log("Invalid User or Password")
}













