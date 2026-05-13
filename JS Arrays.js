let values = [1, 2, 3, "mangos", "Apples", true]
console.log(values)
console.log(values[4])

values[5]=false
console.log(values)

//length
console.log(values.length)

//slice
console.log(values .slice(2,5))

// adding items with push
values.push (8,9, "HP")
conlose.log(values)

// adding items with unshift
values.unshift("oranges",340)
console.log(values)

//removing items with pop
values.pop()
console.log(values)

// removing items with shift 
values .shift()
console.log(values)

// includes
console.log(values .includes('oranges'))

// at 
console.log(values.at(3))
console.log(values.at(-2))

let colors =['red','orange','blue']
let lengthOfColors = colors.length
console.log(lengthOfColors)

colors.splice(1,2,"yellow","black")
console.log(colors)

colors.splice(1,2)

let numbers = [10,2,3,80,1,40]
console.log(numbers.sort())

let arr1 = [1,2,3]
let arr2 = [4,5,6]
let arr3 = arr1.concat(arr2)
console.log(arr3) 

let num1 = [10,20,30]
let num2 = [40,50,60]
let num3 = [...num1,...num2]
console.log(num3)
