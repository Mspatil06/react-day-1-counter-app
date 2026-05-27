//  STRING EXAMPLES
//  count vowels and consonants
let str1 = "hello world"
let vowels = 0
let consonants = 0
for (let ch of str1) {
   if (ch >= 'a' && ch <= 'z') {
       if ("aeiou".includes(ch)) {
           vowels++
       } else if (ch !== " ") {
           consonants++
       }
   }
}
console.log("Vowels:", vowels)
console.log("Consonants:", consonants)

// reverse string and show length
let str2 = "javascript"
let reversed = ""
let length = 0
for (let ch of str2) {
   reversed = ch + reversed
   length++
}
console.log("Original:", str2)
console.log("Reversed:", reversed)
console.log("Length:", length)

// palindrome + uppercase conversion
let str3 = "level"
let upper = str3.toUpperCase()
let check = str3.split("").reverse().join("")
console.log("Uppercase:", upper)
if (str3 === check) {
   console.log("It is a palindrome")
} else {
   console.log("Not a palindrome")
}

//  ARRAY EXAMPLES 
//  sum and average
let arr1 = [10, 20, 30, 40, 50]
let sum = 0
for (let n of arr1) {
   sum += n
}
let avg = sum / arr1.length
console.log("Sum:", sum)
console.log("Average:", avg)

// find largest and smallest
let arr2 = [5, 12, 3, 21, 8]
let largest = arr2[0]
let smallest = arr2[0]
for (let n of arr2) {
   if (n > largest) {
       largest = n
   }
   if (n < smallest) {
       smallest = n
   }
}
console.log("Largest:", largest)
console.log("Smallest:", smallest)

// count even and odd numbers
let arr3 = [1, 2, 3, 4, 5, 6, 7]
let even = 0
let odd = 0
for (let n of arr3) {
   if (n % 2 === 0) {
       even++
   } else {
       odd++
   }
}
console.log("Even count:", even)
console.log("Odd coun t:", odd)







           