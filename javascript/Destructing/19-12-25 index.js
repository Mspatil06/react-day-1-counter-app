//Destructuring a Nested Array
const numbers =[1,[2,3],4]

const[one,[two,three],four]=numbers
console.log(one)
console.log(two)
console.log(three)
console.log(four)

const arr2=[[10,20],[30,40],50]
const [[x,y],[p,q],r]=arr2

console.log(x)
console.log(y)
console.log(p)
console.log(q)
console.log(r)


const arr3=[5,[6,[7,8]]]
const [m,[n,[o,p1]]]=arr3

console.log(m)
console.log(n)
console.log(o)
console.log(p1)

//Destructuring a Nested Object
const user={
    name:"Mallikarjun",
    address:{
        city:"bangalore", state:"karnataka"
    }
}

const{
    name,
    address:{city,state}
}=user
console.log(name)
console.log(city)
console.log(state)

const obj3={
    product:{
        details:{
    name1:"Mobile",price:20000
    }
}
}

const{
     product:{
        details:{name1, price}

}
     }=obj3
    console.log(name1)
    console.log(price) 

        

const obj2={
    id:101,profile:{
        username:"user123",
        contact:{
            email:"msp@gmail.com",phone:"9345678698"
        }
    }
}

const {
    profile:{
        contact:{email,phone}
    }
}=obj2

console.log(email)
console.log(phone)























