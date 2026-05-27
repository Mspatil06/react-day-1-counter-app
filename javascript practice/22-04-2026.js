//for loop
// let sum=0
// for(i=1;i<=5;i++){
// sum=sum+i
// }console.log(sum)

//while loop
// let i=1
// while(i<=10){
//     i++
//     console.log("Arjun")
// }

//do-while loop
let i=11
do {
 console.log("Hello")
 i++
}while(i<=10);


//for-of loop 
//(used for strings and arrays)

// let str="Arjun"

// for(let val of str){
// console.log("val=",val)
// }

//for-in loop
//used for objects and arrays

let student={
    name:"Arjun",
    age:24,
    isPass:true,
}
for (let key in student){
    console.log("key=",key, "value=",student[key])
}


for (num=0;num<=100;num++)
if(num%2===0){
    console.log("num=", num)
}


// let number="16"
// let user=prompt("Guess the number")
// while(user!=number){
//     prompt("you entered wrong number")
// }
// console.log("You entered the correct number")

//strings
//string is a sequence of character used to represent text

let str='Arjun'
console.log(str[4])

//Template literals
//A way to have embeded expressions in strings

let obj={
    item:"pen",
    price:100,
}
console.log(`the cost of ${obj.item} is ${obj.price}`)

//String methods in js
//These are built-in functions to manipulate a string


let str1="        Arjun      "
// str1=str1.toUpperCase()
console.log(str1.trim())

let str2="123456789"
console.log(str2.slice(1,9))

let str3="123456789"
let str4="10"
let result =str3.concat(str4)
console.log(result)

let st="hello"
console.log(st.replace("h","y"))

let string= "i love js"
console.log(string.charAt(4))

// let fullname=prompt("Enter your fullname")
// let username="@"+fullname+fullname.length
// console.log(username)

//Array
let marks=[10,20,30,40,50]
console.log(marks)

//Looping over an array
let cities=["bangalore","hyderbad","mumbai","pune",]
for(city of cities){
    console.log(city.toUpperCase())

}


let items=[200,300,400,500,600]

let k=0

for(let val of items){
    console.log(`value at index = ${val}`)
    let offer =val/10
    items[i]=items[i]-offer   
    console.log(`value after offer = ${items[i]}`)
    i++

}

//Array methods
let fooditems=["apple","cake","pizza","tomato"]
fooditems.push("potato","brinjal","grapes")
console.log(fooditems)


 let companies=["bloomberg", "Microsoft", "uber","google", "IBM", "Netflix"]
  
let val=companies.slice(0,1)
console.log(val)

