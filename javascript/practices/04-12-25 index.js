
var arr=[1,2,3,4]
for(i in arr){
arr[i]=arr[i]+1
}
console.log(arr)

for(i of arr){
    console.log(i)
}

//Testing the array
//some and every

console.log(arr.some(i=> i>3))
console.log(arr.every(i=> i>3))

//join
console.log(arr.join(" / "))

//sort
let arr1=[0,1,3,9,5,4,8,10]
//0,1,3,4,5,8,9,10
console.log(arr1)
arr1.sort()
console.log(arr1)

arr1.sort((a,b)=>a-b)
console.log(arr1)

//removing duplicates
var m=[1,2,3,4,5,3,4]
console.log(new Set(m))

//indexOf
var n=[]
for (i of m){
    if(n.indexOf(i) == -1){
        n.push(i)
}
}
console.log(m)
console.log(n)

//Sort in ascending order
let ar=[6,4,8,2,9,1]
for(let i=0; i<ar.length; i++){
    for(let j=i+1; j<ar.length; j++){
        if(ar[i]>ar[j]){
            let temp= ar[i]
            ar[i]=ar[j]
            ar[j]=temp
        }
}
}
console.log(ar)

//Sort in descending order
let a=[6,4,8,2,9,1]
for(let i=0; i<a.length; i++){
    for(let j=i+1; j<a.length; j++){
        if(a[i]<a[j]){
            let temp= a[i]
            a[i]=a[j]
            a[j]=temp
        }
}
}
console.log(a)
//map, filter and reduce


console.log(m.filter(i=> i>3))

//map
//double each number
let numbers=[10,20,30,40,50]
let doubled=numbers.map(function(n){
    return n*2
})
console.log(doubled)

//lengths of each word
let words=["apple","dog","table"]
let lengths=words.map(function(w){
    return w.length
})
console.log(lengths)

//Extract "name" field from objects
let employees=[
    {name: "Arjun", code:604},
     {name: "Anil", code:845},
      {name: "Ravi", code:942}
]
let names =employees.map(function(s){
return s.name 
 
})
console.log(names)

//increase salary of each employee by 10%
let salary=[14000, 15000, 16000]
let newsalary = salary.map(function(s){
   return s +(s*0.10)
})
console.log(newsalary)

//filter
let num=[5,8,13,20,17,15]
let bignum=num.filter(function(n){
    return n>10
})
bignum.sort((a,b)=>a-b)
console.log(bignum)

//filter even numbers
let num1=[5,8,13,20,17,15]
let evens=num1.filter(function(n){
    return n % 2===0
})
console.log(evens)

//reduce
let nums=[12,5,9,14]
let max =nums.reduce(function(acc, val){
    return acc+val
},0)
console.log("sum=",max)

//conveert array into single string
let words1=["Hello", "Goodmorning", "All"]
let sentence=words1.reduce(function(str, w){
    return str + " " + w
}, "")
console.log(sentence)

//flattening of array
let x=[1,2,3,4,5,[6]]
console.log(x.flat(6))

let M=[1,2,3,4,5,[6,[3,55,8,5,342,[44]]]]
console.log(M.flat(Infinity))

//objects
//objectliteral way
let q={}
console.log(q)


//new keyword
let p=new Object()
console.log(p)

var obj={one:"20",b:"hello",c:20}
console.log(obj.c)
console.log(obj["one"])

obj.hello="good morning"
console.log(obj)

delete obj.one
console.log(obj)

obj.b="hey"
console.log(obj)








