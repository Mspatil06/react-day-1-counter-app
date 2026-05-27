//loops
// Loops are used to execute a piece of code again and again

//for loop

// for(i=1; i<=5;i++){
//     console.log("a")
// }    syntax

for(count=1; count<=5; count++){
    console.log("Arjun")
}


//sum of 1 to 100

let sum=0;
let n=100;

for(let i=1; i<=n; i++){
    sum=sum+i
}
console.log("sum =",sum)

//infinite loop :- A loop that never ends

//while loop

// while(condition){

// }  syntax

// let i=5
// while(i<=5){
//     console.log("i =",i);
//     i++
// }

// do-while loop

// do{

// }while(condition); syntax    


// let i=1
// do{
// console.log("i =",i)
// i++;
// }while(i<=5);


//for-of loop- for string it is used

// let(let val of strVar){

// }   syntax

let str="Arjun";

let size=0;
for(let val of str){
    console.log("val =", val)
    size++;
}

console.log("size of str =",size)

//for-in loop- used for objects

// let(let key in ObjVar){

// } syntax

let student={
    name:"Arjun",
    age:"24",
    Grade:"A",
}

for(let key in student){
console.log("key =", key, "value =", student[key])
}


// print all even numbers from 1 to 100 

for(let i=1;i<=100;i++){
    if(i%2!==0){
console.log("i =", i)
    }
}



