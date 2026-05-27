// var a=10
// var abc="30"
// var name="Mallikarjun"
// var bool=true
// var N 
// var l=null
// console.log(a)
// console.log(abc)
// console.log(name)
// console.log(bool)
// console.log(N)
// console.log(l)

// console.log(typeof(abc))

var string="Hello"
var n='Hello'
var s=`Hello`
console.log(string,typeof(string))
console.log(n,typeof(n))
console.log(s,typeof(s))

// number
var p=10
console.log(p,typeof(p))

// boolen(true/false)
var a=true
var b=false
console.log(a,typeof(a))
console.log(b,typeof(b))

// undefined
var Ab
console.log(Ab)

// null
var N="null"
console.log(N)

var s="string"
var k=1
var m=true
var t
var a=null
console.log(s,typeof(s))
console.log(k,typeof(k))
console.log(m,typeof(m))
console.log(t,typeof(t))
console.log(a,typeof(a))

//

var b=10
console.log(10,typeof(b))

// Reference datatypes
// object
// arrays
// functions
// E.S-6(map , weakmap , set , weak set)
// Date
// Regular Expression

// objects -> collection of key value pairs
// each key and value is seperated by :
// each key value pair is seperated by , 

var obj={name:"Mallikarjun",role:"Associate Software Engineer",location:"bidar", number:9019823056 ,male:true, salary:34567 , attendence:{jan:20,fab:30,mar:30},arr:[70,800,9000]}
console.log(obj)

// arrays

var arr=[1,2,3,4,"hello","hii",987654321,true,false,null,[1,22,333,5678],{name:"Mallikarjun"}]
console.log(arr)

// Function-> Function is a block of code which is used to do some task and return some value

function Hello(){
    console.log("hii how are you?")
}
Hello()
console.log("'hii")

// calculation of salary based on number of working days
console.log(2000*18)
console.log(2000*19)
console.log(2000*20)

function salary(name,workingdays){       // Parameters
    var perday=2000
    console.log("Monthly salary of",name,"is",perday*workingdays)
    console.log("Execution completed")
    return perday*workingdays
}
   
salary("shan",18)   //Arguments
salary("mahan",19)
salary("ram",20)
salary("nash",21)

console.log("All salaries are calculated")

//map-> The data will be stored in key value pairs and key can be of any datatype
var m={name:"Mallikarjun",1:"date",true:"value"}
console.log(m)
var l = new Map()
l.set("name","Mallikarjun")
l.set(1,"date")
l.set(true,"value")
console.log(l)
