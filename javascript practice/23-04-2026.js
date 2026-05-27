// DOM SETUP 

const root = document.createElement('div')
root.style.fontFamily = 'sans-serif'
const heading = document.createElement('h1')
heading.textContent = 'JavaScript Concepts Demo'
const info = document.createElement('p')
info.textContent = 'Click the button to load users from API'
const btn = document.createElement('button')
btn.textContent = 'Get Users'
const output = document.createElement('div')
output.style.marginTop = '20px'
root.appendChild(heading)
root.appendChild(info)
root.appendChild(btn)
root.appendChild(output)
document.body.appendChild(root)

// CLASS + OBJECT 
class Person {
 constructor(name, email) {
   this.name = name
   this.email = email
 }
 getDetails() {
   return `${this.name} - ${this.email}`
 }
}

//  CALLBACK EXAMPLE 
function handleData(data, callback) {
 const processed = data.slice(0, 5)
 callback(processed)
}

// PROMISE EXAMPLE 
function delay(ms) {
 return new Promise(resolve => {
   setTimeout(() => {
     resolve('Waited a bit before fetching...')
   }, ms)
 })
}

// FETCH + ASYNC/AWAIT 
async function getUsers() {
 output.innerHTML = 'Loading data...'
 try {
   const msg = await delay(1000)
   const res = await fetch('https://jsonplaceholder.typicode.com/users')
   const data = await res.json()
   handleData(data, users => {
     output.innerHTML = `<p>${msg}</p>`
     users.forEach(u => {
       const person = new Person(u.name, u.email)
       const card = document.createElement('div')
       card.style.border = '1px solid #ccc'
       card.style.padding = '10px'
       card.style.margin = '5px'
       card.textContent = person.getDetails()
       
       // EVENT LISTENER 
       card.addEventListener('mouseenter', () => {
         card.style.backgroundColor = '#f0f0f0'
       })
       card.addEventListener('mouseleave', () => {
         card.style.backgroundColor = 'white'
       })
       card.addEventListener('click', () => {
         alert('You clicked ' + person.name)
       })
       output.appendChild(card)
     })
   })
 } catch (err) {
   output.innerHTML = 'Something went wrong'
   console.error(err)
 }
}

//  BUTTON EVENT 
btn.addEventListener('click', () => {
 getUsers()
})

// OBJECT LITERAL EXAMPLE 
const appMeta = {
 name: 'Concept Demo App',
 version: '1.0',
 showInfo() {
   console.log(this.name + ' v' + this.version)
 }
}
appMeta.showInfo() 

//Array methods
let fooditems=["apple","cake","pizza","tomato"]
fooditems.push("potato","brinjal","grapes")
console.log(fooditems)


 let companies=["bloomberg", "Microsoft", "uber","google", "IBM", "Netflix"]
  
companies.push("Amazon")
console.log(companies)


//Function  
 
function sum(x,y){
 let s=x+y;
 return s;
}
let val=sum(30,43)
console.log(val)

//function parameters are like local variables of function, block scope.

// //Arrow Function
// function add(a,b){
//     return(a+b);
// }

// function mul(a,b){
//     return(a*b);
// }

const arrowsum=(p,q)=>{
  console.log(p+q);
};

//Multiplication function

const mulfun=(c,d)=>{
  console.log(c*d)
}
mulfun(40,6)

function countvowels(str){
  let count=0;
  for(const char of str){
if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u" ){
count++;
}
  }   
console.log(count); 
  }

const countvowls=(str)=>{      
  let count=0;
  for(const char of str){ 
if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
count++;
}
  }
console.log(count);
} 

//forEach loop Array


