let person ={
    name :"Jane Doe",
    age : 29,
    address :"12 kimathi St",
    "is employed": true
}
console.log(person)
console.log(person.name)
console.log(person.age)
console.log(person["is employed"])
console.log(person["address"])

console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))

person.name = "alice"
console.log(person)

let my_arr=[23,'jane',560,['lesson','maths',{'currency' : 'KES'}], 987,76,'john']

let number = number(String(my_arr[4]).split('').reverse().join(''))
 console.log(value)

 my_arr[4] = valueconsole.log(my_arr)  
 console.log(my_arr)

 my_arr[3][2].amount = 90
 console.log(my_arr)

 let car = {
    make : "Toyota",
    yom : 2014,
 }
 car.color = "red"
 console.log(car)