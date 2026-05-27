//shallow copy -->spread,assign,keys/entries
//deep copy    -->structuredClone,JSON methods,recursion
//normal copy  -->operator


//object.assign -->copy only object not array
//for...in loop -->copy only object not array
//array.form    -->copy only array not object 
//slice         -->copy only array not object     
//concat        -->copy only array not object 

//object.assign
let person ={name: "Arjun", age:23 }
 copy = Object.assign({}, person)
console.log(copy)

//for...in loop
let obj={a:10, b:20}
 copy={}
for (let key in obj){
    copy[key]=obj[key]
}
console.log(copy)

//array.form 
let arr=[10,20,30,40]
copy=Array.from(arr)
console.log(copy)

//slice   
let ar=[7,8,9]
copy=ar.slice()
console.log(copy)

//concat  
let array=[4,5,6,7]
copy=[].concat(arr)
console.log(copy)


//object.keys:--> Returns:Array of keys of an object (only property names)
let per ={name:"Arjun", age:23, city:"hyderbad"}
let keys = Object.keys(per)
console.log(keys)

//object.values:--> Returns:Array of values of an object (only property values)
let personsdetails ={name:"Arjun", age:23, city:"hyderbad"}
let values = Object.values(personsdetails)
console.log(values)

//object.entries
let details ={name:"Arjun", age:23, city:"hyderbad"}
let entries = Object.entries(details)
console.log(entries)

//structured copy(structuredClone)
let object={a:1, b:{c:2}}
 copy=structuredClone(object)
 copy.b.c=100

console.log(object)
console.log(copy)

//date
let d= new Date()
console.log(d)

//template string
let p=10
let q=20

console.log("the value of a is:",p,"the value of b is:",q,"and their sum is:",p+q)
console.log(`the value of a is ${p} the value of b is ${q} and their sum is ${p+q}`)

//math object
var ab=10
var bc=10.9

console.log(Math.floor(bc))
console.log(Math.ceil(bc))
console.log(Math.round(bc))
console.log(Math.sqrt(25))
console.log(Math.pow(2,5))
console.log(Math.floor(Math.random()*10000)) 

//  Math.floor 
let price = 99.99
let temperature = 28.76
console.log("Math.floor:")
console.log(Math.floor(price))
console.log(Math.floor(temperature))

// Math.ceil 
let height = 5.2
let timeTaken = 12.01
console.log("Math.ceil:")
console.log(Math.ceil(height))
console.log(Math.ceil(timeTaken))

//  Math.round 
let rating=4.45
let speed = 89.7
console.log("Math.round:")
console.log(Math.round(rating))
console.log(Math.round(speed))

// Math.sqrt 
let area = 144
let numberA = 100
console.log("Math.sqrt:")
console.log(Math.sqrt(area))
console.log(Math.sqrt(numberA))

// Math.pow
let square = Math.pow(7, 2)
let cube = Math.pow(4, 3)
console.log("Math.pow:")
console.log(square)
console.log(cube)

//generating random whole number between 0 to 9

let num=Math.floor(Math.random()*10)+1
console.log(num)

//generating random number between two numbers
let max=5
let min=15
let numb=Math.floor(Math.random()*(max-min))+min
console.log(numb)

//string
var a ="hello"
console.log(a.length)

//toUpperCase
let name="mallikarjun"
let upperName=name.toUpperCase()
console.log(upperName)

//tolowererCase
let city="BENGALORE"
let lowerCity=city.toLowerCase()
console.log(lowerCity)
























