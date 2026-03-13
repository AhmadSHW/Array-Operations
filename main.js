let colours = ["red", "green", "blue", "black"]
console.log(colours[0])
console.log(colours[3])
colours.splice(1, 1, "yellow")
console.log(colours)


let numbers = [10, 20, 30, 40, 50]
for (let i = numbers.length - 1; i >= 0; i--) {
	console.log(numbers[i])
}

let numbers2 = [5, 10, 15, 20, 25]
if (numbers2.includes(25)) {
	console.log("fount at position X")
} else {
	console.log("not found")
}


let scores = [50, 20, 70, 10, 40]
scores.sort((a, b) => a - b)
console.log(scores)
scores.sort((a, b) => b - a)
console.log(scores)


let names = ["shatha", "omar", "sami", "Dalia" , "Ali", "Huda"]
names.sort()
console.log(names)


let animals = ["dog", "cat", "rabbit"]
animals.push("elephant")
animals.unshift("lion")
animals.splice(2, 0, "tiger")
console.log(animals)

let fruits2 = ["apple", "banana", "cherry", "date"]
fruits2.shift()
fruits2.pop()
 let index = fruits2.indexOf("banana")
if (index !== -1) {
  fruits2.splice(index, 1)
}
console.log(fruits2)




let array1 = [1, 2, 3]
let array2 = [4, 5, 6]
let combinedArray = array1.concat(array2)
console.log(combinedArray)


let items = ["A", "B", "C", "D", "E"]
let firstpart = items.slice(0, 3)
let secondpart = items.slice(3)
console.log(firstpart)
console.log(secondpart)

let numbers3 = [1, 5, 10, 15, 20, 25, 30]
for (let i = 0; i < numbers3.length; i++) {
	if (numbers3[i] >= 15) {
	console.log(numbers3[i])
}
}

let input = "1,2,2,3,4,4,5"
let output = [new Set(input.split(','))]
console.log(output)



function rotatearray(arr, n) {
	let endpart = arr.slice(-n);
	let startpart = arr.slice(0,arr.length - n);
	return endpart.concat(startpart);
}
 let input2 = [1, 2, 3, 4, 5];
 let n = 2;
 console.log(rotatearray(input2, n));



