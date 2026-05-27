// 1. Object Creation

//  Literal object
const user = {
 name: "Arun",
 age: 22
}
console.log(user)

// Using Object constructor
const book = new Object()
book.title = "JavaScript Basics"
book.price = 299
console.log(book)
// Example 3: Using function constructor
function Animal(type, sound) {
 this.type = type
 this.sound = sound
}
const dog = new Animal("Dog", "Bark")
console.log(dog)


// 2. Accessing Properties

//  Dot notation    
console.log(user.name)
//  Bracket notation
console.log(user["age"])
//  Dynamic key
const key = "name"
console.log(user[key])

// 3. Adding 

// Example 1
user.city = "Chennai"
console.log(user)
// Example 2
user["country"] = "India"
console.log(user)  
// Example 3
const laptop = {}
laptop.brand = "Dell"
laptop.price = 50000
console.log(laptop)


// 4. Updating Properties

// Example 1
user.age = 25
console.log(user)
// Example 2
user["city"] = "Bangalore"
console.log(user)
// Example 3
laptop.price = 55000
console.log(laptop)


// 5. Deleting Properties

// Example 
delete user.country
console.log(user)

// Example 
delete laptop.price
console.log(laptop)

// Example 
const temp = { a: 1, b: 2 }
delete temp.a
console.log(temp)


// 6. Methods in Objects

// Example 
const person = {
 name: "Rahul",
 greet: function() {
   console.log("Hi " + this.name)
 }
}
person.greet()

// Example 
const calculator = {
 add(a, b) {
   return a + b
 }
}
console.log(calculator.add(5, 3))
// Example 
const car = {
 brand: "BMW",
 show() {
   console.log("Car brand is " + this.brand)
 }
}
car.show()


// 7. Looping through Objects

// Example: for...in
for (let key in user) {
 console.log(key, user[key])
}
// Example : Object.keys
Object.keys(user).forEach(key => {
 console.log(key, user[key])
})
// Example : Object.entries
Object.entries(user).forEach(([key, value]) => {
 console.log(key, value)
})


// 8. Nested Objects

// Example 
const student = {
 name: "Priya",
 address: {
   city: "Chennai",
   pincode: 600001
 }
}
console.log(student.address.city)

// Example 
const company = {
 name: "TechCorp",
 employee: {
   name: "Sam",
   role: "Developer"
 }
}
console.log(company.employee.role)

// Example 
const school = {
 class: {
   section: {
     strength: 40
   }
 }
}
console.log(school.class.section.strength)

// 9. Object Destructuring

// Example 
const { name, age } = user
console.log(name, age)

// Example 
const { brand, model } = dog
console.log(brand, model)

// Example 
const { city } = student.address
console.log(city)