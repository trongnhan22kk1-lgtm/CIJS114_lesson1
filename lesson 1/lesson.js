const studentName= 'Levis'

const notify1 = 'My name is' + studentName

const notify2 = 'My name is' + 'Levis'

// Template literal 
const notify3 = `My name is ${studentName}`
console.log(notify3)
console.log(Number(10000).toLocaleString())

// Function 

// 1. Normal Function 

function sayHello(name){
    // console.log(`Hello my friend! ${name}`)
    return `Hello my friend! ${name}`
}
const result= sayHello('Linh')
console.log(result)
console.log(sayHello('Toan'))

// 2. Arrow function 
const sum = (a,b) => {
    return a+b
}
console.log(sum(5,4))

const resultSum = sum(5,10)
console.log(resultSum)

// const sum = (a,b) => a+b 

const greet = name =>{
    console.log("Hello " + name)
}
greet('Hannal')

// Rest Operator
function sum(...args) {
  let total = 0
	for (let i = 0; i < args.length; i++) {
		total += args[i]
  }
  return total;
}
sum(1, 2, 3, 4, 5) // 15