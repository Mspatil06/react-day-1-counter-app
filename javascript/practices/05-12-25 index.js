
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

//constructor
const person = {
   name: "Arjun",age: 22,
   setDetails: function(n, a) {
       this.name = n
       this.age = a
   }
}
person.setDetails("Mallikarjun", 25)
console.log(person.name)
console.log(person.age)

function Employee(id, salary) {
this.id = id;
this.salary = salary;
}
const e1 = new Employee(101, 25000);
const e2 = new Employee(102, 30000);
console.log(e1.id, e1.salary);
console.log(e2.id, e2.salary);

//class
class Person {
   constructor(name, city) {
       this.name = name;
       this.city = city;
   }
}
const p1 = new Person("Arjun", "Bidar");
console.log(p1.name);
console.log(p1.city);

//copying of objects
//normal copy
//deep copy
//shallow copy

var obj={one:"a",b:"hello",c:20,obj:{a:"Hello",b:"hai"}}
console.log(obj)

//normal copy
var obj1=obj

console.log(obj)
console.log(obj1)
obj.a="a"

obj1.d="four"
console.log(obj1)
console.log(obj)

//shallow copy with help of spread operator
var original={one:"a",b:"hello",c:20,obj:{a:"Hello",b:"hai"}}
var copy={...original}

copy.name="hello"
copy.obj.a="goodmorning"
original.k="bye"
console.log("copy",copy)
console.log("original",original)

//for primitive datatypes will not change,reference datatype will change
//deep copy JSON.parse and JSON.stringify

var copy1= JSON.parse(JSON.stringify(original))
console.log("copy1",copy1)
copy1.one="bye"
copy1.obj.a="hey"
console.log("copy",copy1)
console.log("original",copy1)


//copying of arrays

var arr=[100,200,300,[765,546,473]]

//normal copy

var copy=arr
console.log(arr[3][0])
console.log("arr",arr)
arr[0]=10
console.log("copy",copy)

//shallow copy

var copy1=[...arr]
copy1[0]=6789
copy1[3][0]=1890
console.log("original",arr)
console.log("copy",copy1)

//deep copy

var copy2=JSON.parse(JSON.stringify(arr))
console.log(copy2)

copy2[3][0]="hello"
console.log(copy2)
console.log(arr)




















