//string
let str = new String("hello world")
console.log(str)

//substring
console.log("JavaScript".substring(4, 10))
console.log("HelloWorld".substring(0, 5))
console.log("Banana".substring(1, 4))

//String length 
let a = "Hello"
console.log(a.length)

let b = "JavaScript"
console.log(b.length)

let c = "Hi World"
console.log(c.length)

// Accessing Characters
let str1 = "Hello"
console.log(str1[0])

let str2 = "Cat"
console.log(str2.charAt(1))

let str3 = "World"
console.log(str3[4])

//StartsWith

console.log("Hello".startsWith("H"))
console.log("Java".startsWith("Ja"))
console.log("World".startsWith("or"))
 
// endsWith
console.log("Hello".endsWith("o"))
console.log("programming".endsWith("ing"))
console.log("Data".endsWith("taa"))

//replace
console.log("Hello John".replace("John", "Arjun"))
console.log("apple mango apple".replace("apple", "banana"))
console.log("Hi Hi".replace("Hi", "Hello"))

//replaceALL
console.log("apple apple".replaceAll("apple", "mango"))
console.log("aaabbbaaa".replaceAll("a","p"))
console.log("Hi Hi Hi".replaceAll("Hi","Hello"))

//trim
console.log(("Hello").trim())

//trimStart
console.log(("Hello").trimStart())

//trimEnd
console.log(("Hello").trimEnd())

//Split

console.log("apple,banana,orange".split(","))
console.log("hello world".split(" "))
console.log("abc".split(""))

//repeat
console.log("Hi ".repeat(3));
console.log("*".repeat(5))
console.log("OK".repeat(2))

//charCode
console.log("A".charCodeAt(0))
console.log("a".charCodeAt(0))
console.log("Z".charCodeAt(0))

//toString
let n = 123
console.log(n.toString())

let bool = true
console.log(bool.toString())

let arr = ["a","b"]
console.log(arr.toString())


// 3. Smart Type Converter
// Description: Write a function smartConvert(value) that:
// •	Converts string numbers to integers
// •	Converts boolean values to strings
// •	Prints the original type and the converted type
// Example:
// smartConvert("123"); // "Original: string, Converted: number"
// smartConvert(true);  // "Original: boolean, Converted: string"

function smartConvert(value) {
 let originalType = typeof value
 let convertedValue
 let convertedType
 if (originalType === "string" && !isNaN(value)) {
  
   convertedValue = Number(value)
   convertedType = typeof convertedValue
 } else if (originalType === "boolean") {

   convertedValue = String(value)
   convertedType = typeof convertedValue
 } else {
 
   convertedValue = value
   convertedType = originalType
 }
 console.log(
   `Original: ${originalType}, Converted: ${convertedType}`
 )
}

smartConvert("123")
smartConvert(true)
smartConvert("hello")


// 7. Season Finder
// Description: Write a function season(month) that returns the season based on the month number (1–12). Use a switch-case statement.
// •	Winter: December, January, February
// •	Spring: March, April, May
// •	Summer: June, July, August
// •	Autumn: September, October, November


function season(month) {
 switch (month) {
   case 12:
   case 1:
   case 2:
     return "Winter"

   case 3:
   case 4:
   case 5:
     return "Spring"

   case 6:
   case 7:
   case 8:
     return "Summer"

   case 9:
   case 10:
   case 11:
     return "Autumn"

   default:
     return "Invalid month"
 }
}
console.log(season(1))
console.log(season(4))
console.log(season(7))
console.log(season(10))
console.log(season(13))

// 9. Multiplication Table
// Description: Write a function multiplicationTable(n) that prints an n x n multiplication table to the console.
// Example (n=3):
// 1 2 3
// 2 4 6
// 3 6 9

function multiplicationTable(n) {
 for (let i = 1; i <= n; i++) {
   let row = ""
   for (let j = 1; j <= n; j++) {
     row += (i * j) + " "
   }
   console.log(row.trim())
 }
}

multiplicationTable(3)


// 10. Random Number Loop
// Description: Write a loop that generates random numbers between 1 and 10 and stops only when it generates the number 7. Print each number as it is generated.
while (true) {
let randomNum = Math.floor(Math.random() * 10) + 1
console.log(randomNum)
if (randomNum === 7) {
break
}
}
 

// 11. Object Iteration
// Description: Given an object students = { Alice: 85, Bob: 92, Carol: 78 }, use a for-in loop to print key-value pairs and a for-of loop to print all the scores.

let students = {
 Alice: 85,
 Bob: 92,
 Carol: 78
}
for (let name in students) {
 console.log(name + " : " + students[name])
}
for (let score of Object.values(students)) {
 console.log(score)
}

// 12. Closure Multiplier
// Description: Write a function createMultiplier(x) that returns another function. The returned function should multiply any input by x.
// Example:
// const multiplyBy3 = createMultiplier(3);
// multiplyBy3(5); // 15

function createMultiplier(x) {
 return function (y) {
   return y * x
 }
}

let double = createMultiplier(2)
let triple = createMultiplier(3)
console.log(double(5))
console.log(triple(4))

// 13. Currying Function
// Description: Write a function sum(a)(b) that returns the sum of a + b using function currying.

function sum(a) {
 return function (b) {
   return a + b
 }
}
console.log(sum(5)(3))












