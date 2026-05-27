//NESTED ARRAY

const nestedArray = [1, [2, 3], [4, [5, 6]]]
const [a, [b, c], [d, [e, f]]] = nestedArray
console.log("Nested Array:")
console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e)
console.log(f)


// NESTED OBJECT

const nestedObject = {name: "Rahul", marks: {math: 85,science: 90,extra: {sports: "A+"
   }
 }
}
const {name,marks: {math,science,extra: { sports }
 }
} = nestedObject
console.log("\nNested Object:")
console.log(name)
console.log(math)
console.log(science)
console.log(sports)


 //ARRAY INSIDE OBJECT

const employee = {
 id: 101,
 skills: ["JavaScript", "Python", "AWS"]
}
const {
 skills: [skill1, skill2]
} = employee
console.log("\nArray Inside Object:")
console.log(skill1)
console.log(skill2)


//OBJECT INSIDE ARRAY

const users = [
 { name: "Shanu", age: 22 },
 { name: "Ravi", age: 25 }
]
const [
 { name: user1Name, age: user1Age },
 { name: user2Name, age: user2Age }
] = users
console.log("\nObject Inside Array:")
console.log(user1Name, user1Age)
console.log(user2Name, user2Age)


//modules
import good from './index1.js'

import {a1} from "../DOM/indexm.js"
console.log(good) 

export default function sum(a,b){
  
return a+b
}

export let arr=[1,2,3,4]

export function hello() {
  
}

export function diff() {
  
}

function bye() {
  

}

console.log(sum(1,2))

//2ways

//default  only 1 export can be done
//we can import with any name
//no need of {} at the time of input
//named export n number export can be done







 


































