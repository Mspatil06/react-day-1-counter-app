//DOM

//Document object model

// It will attach the document in the form of a tree structure

//HTML
//Head(Meta..Tags),Bodt header(nav),Section(h,....) footer(.....) (content)

//reading dom element

//GetElementById()
//GetElementByClassName
//GetElementBytagName
//querySelector
//querySelectorAll

console.log(document)
let h1=document.getElementById("heading")
let h4=document.getElementById("text")
console.log(h4)
console.log(h1)
let c = document.getElementsByClassName("h1")
console.log(c)

let E = document.getElementsByTagName("h1")
console.log(E)

let q=document.querySelector(".h1")
console.log(q)

// 1. getElementById()
let byId = document.getElementById("heading12")
console.log("getElementById:", byId)

// 2. getElementsByClassName()
let byClass = document.getElementsByClassName("h1")
console.log("getElementsByClassName:", byClass)

// 3. getElementsByTagName()
let byTag = document.getElementsByTagName("h1")
console.log("getElementsByTagName:", byTag)

// 4. querySelector()  → selects first matching element
let firstMatch = document.querySelector(".h1")
console.log("querySelector:", firstMatch)













