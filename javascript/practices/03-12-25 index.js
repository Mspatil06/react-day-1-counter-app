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

// some() examples
const numbe = [12, 5, 30, 9]
const hasSmallNumber = numbe.some(function(n){
   return n < 10
})
console.log("Has number less than 10:", hasSmallNumber)

const items = ["pen", "pencil", "scale"]
const hasScale = items.some(function(i){
   return i === "scale"
})
console.log("Contains scale:", hasScale)

const salaries = [12000, 18000, 25000]
const above20k = salaries.some(function(s){
   return s > 20000
});
console.log("Any salary above 20000:", above20k)

// every() examples
const ages = [19, 22, 25]
const allAdults = ages.every(function(a){
   return a >= 18
})
console.log("All are adults:", allAdults)

const lengths = [5, 7, 6]
const allGreaterThan4 = lengths.every(function(l){
   return l > 4
})
console.log("All values greater than 4:", allGreaterThan4)

const scores = [80, 75, 90]
const allAbove70 = scores.every(function(s){
   return s > 70
})
console.log("All scores above 70:", allAbove70)

//join
const fruits = ["apple", "banana", "mango"]
const result1 = fruits.join()
console.log(result1)
// apple,banana,mango

const result2 = fruits.join(" - ")
console.log(result2);
// apple - banana - mango

//sort
const num = [5, 2, 9, 1]
const sortedNums = num.sort()
console.log(sortedNums)
// [1, 2, 5, 9]

const names = ["Rahul", "Asha", "Kiran"]
const sortedNames = names.sort()
console.log(sortedNames)
// ["Asha", "Kiran", "Rahul"]





















