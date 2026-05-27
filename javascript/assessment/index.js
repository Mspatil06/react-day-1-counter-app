// //Write a function isPalindrome(str) that checks if a given string reads the same backward as forward. The function should ignore spaces, punctuation, and letter case.

function isPalindrome(str) {
   let reversed = ""
   for (let i = str.length - 1; i >= 0; i--) {
       reversed = reversed + str[i]
   }
   if (str === reversed) {
       return true
   } else {
       return false
   }
}
console.log(isPalindrome("madam"))
console.log(isPalindrome("hello"))


// //Write a function countVowels(str) that counts the number of vowels (a, e, i, o, u) in a string. The function should work for both uppercase and lowercase letters.
function countvowel(str){
   let count=0
   let vowels="aeiouAEIOU"

   for (let i=0;i<str.length; i++){
    if(vowels.includes(str[i])){
        count++
    }
   }
return count
}
console.log(countvowel("JavaScript"))
console.log(countvowel("HELLO"))


//Logical Expression Evaluator
//Description: Write a function evaluateExpression(a, b, c) that returns true if (a + b) > c and (b - c) < a; otherwise, it returns false.


function evaluateExpression(a,b,c){
    if ((a+b>c)  && (b-c<a)){
        return true
    }else{
        return false
    }
}
let results=evaluateExpression(10,20,30)
console.log(results)

// 5. Maximum of Three Numbers
// Description: Write a function maxOfThree(a, b, c) that returns the largest of three numbers using nested ternary operators.
// Example:
// maxOfThree(5, 10, 8); // 10

function maxOfThree(a,b,c){
    let max=(a>b)? a:b
    max = (max>c)? max:c
    return max
    
}
let result =maxOfThree(5,10,8)
console.log(result)


// 6. Grading System
// Description: Write a function finalGrade(score, attendance) that calculates a student’s grade based on the following criteria:
// •	"A+" if score > 90 and attendance > 75%
// •	"B" if score > 75 and attendance > 60%
// •	"C" otherwise

function finalGrade(score, attendance) {
   if (score > 90 && attendance > 75) {
       return "A+"
   } else if (score > 75 && attendance > 60) {
       return "B"
   } else {
       return "C"
   }
}
console.log(finalGrade(92, 80))
console.log(finalGrade(78, 65))
console.log(finalGrade(60, 50))
















