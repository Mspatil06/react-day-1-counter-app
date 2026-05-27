//Array 
var arr=[1,2,3,4]
console.log(arr)

//push-> adding an element into array
//push is used to add elements at the end of the array
//unshift is used to add elements at the beganing of the array
function hey(){
arr.push(5)
}
hey()
console.log(arr)
arr.push(6)
console.log(arr)
arr.push(7)
console.log(arr)

//unshift-->to add an element at the beganing 
arr.unshift(8)
console.log(arr)

//splice(indexvalue,deletecount,new)--> we can add at any location
arr.splice(2,1,"hello")
console.log(arr)

// we can access a single item in array items with the help of index value
// it starts from 0 and ends at n-1 --> length of the array

var a=[1,2,3,4]
console.log(a[1])
console.log(a[2])
console.log(a[3])

//pop--> Remove element from the array

arr.pop()
console.log(arr)

//shift

arr.shift()
console.log(arr)

//splice
arr.splice(1,2)
console.log(arr)

//Add elements at the beginning and at the end
var arr=[15,20,]
arr.splice(0,0,5,10)
arr.splice(arr.length,0,25,30)
console.log(arr)

//Remove elements at the beginning and at the end
var arr=[10,20,30,40,50,60,70,80,90]
arr.splice(0,2)
arr.splice(arr.length -2,2)
console.log(arr)

//finding the length of an array
//using for loop
var arr=[5,6,7,8,9]
var count=0
for(var i=0;arr[i] !== undefined;i++ ){
   count++
}
console.log(count)

//using while loop
var arr=[5,6,7,8]
var count=0
while(arr[count] !== undefined ){
   count++
}
console.log(count)

//using for..of loop
var arr=[5,6,7]
var count=0
for(var value of arr){
   count++
}
console.log(count)

//using recurssion
var arr=[5,6]
function length(a, i=0){
    if (a[i] === undefined)
    return i
    return length(a, i+1)
}
console.log(length(arr))

let array=[10,20,30,40]
let sum=0

for(i=0;i<array.length;i++){
    sum=sum+array[i]
}
console.log("sum of array is:", sum)

let ar=[10,2,30,5,60]
let max=ar[0]
let min=ar[0]
for(i=1;i<ar.length;i++){
    if(ar[i]> max){
        max=ar[i]
}
 if(ar[i]> min){
        min=ar[i]
}
}
console.log("Maximun value is:",max)
console.log("Mainimum value is:", min)

function factorial (n){
     let result=1
    for(i=1;i<=n;i++){
      result=result*i
    }
    return result
}
console.log(factorial (5))

let str="POPY"
let reversed=""

for(let i=str.length -1; i>=0;i--){
   reversed =reversed+str[i]
}
if(str===reversed){
    console.log(str+" is a palindrome")
}
else{
    console.log(str+"is not a palindrome")
}


let no=[1,2,3,4,5]
console.log(no)
console.log(no[3])
console.log(no.indexOf(3))

//indexOf value is used to find the index of particular element in a array
//if the value is not present then it will return -1

//includes -->true/false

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















